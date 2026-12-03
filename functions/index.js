/**
 * Cloudflare Pages Function for `/` — dual-delivery content negotiation.
 *
 * When an AI agent or HTTP client requests Markdown (`Accept: text/markdown`
 * with preference >= `text/html`), serves `/llms-full.txt` directly from static
 * assets with `Content-Type: text/markdown; charset=utf-8` and `Vary: Accept`.
 * Otherwise serves the standard HTML portfolio while advertising the alternate
 * Markdown and llms.txt endpoints via RFC 8288 `Link` headers.
 */

function parseAcceptQuality(acceptHeader, targetType) {
  const ranges = acceptHeader.split(",").map((part) => part.trim().toLowerCase());
  let best = -1;

  for (const range of ranges) {
    if (!range) continue;
    const [mediaType, ...params] = range.split(";").map((s) => s.trim());
    if (mediaType !== targetType) continue;

    let q = 1.0;
    for (const param of params) {
      if (param.startsWith("q=")) {
        const parsed = Number.parseFloat(param.slice(2));
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (q > best) best = q;
  }

  return best;
}

function prefersMarkdown(acceptHeader) {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes("text/markdown")) return false;

  const mdQ = parseAcceptQuality(lower, "text/markdown");
  if (mdQ <= 0) return false;

  const htmlQ = parseAcceptQuality(lower, "text/html");
  return htmlQ < 0 || mdQ >= htmlQ;
}

export async function onRequest(context) {
  const { request, env } = context;
  const accept = request.headers.get("accept") || "";
  const linkHeader =
    '<https://sriomkar.com/llms.txt>; rel="alternate"; type="text/plain", ' +
    '<https://sriomkar.com/llms-full.txt>; rel="alternate"; type="text/markdown"';

  if (
    (request.method === "GET" || request.method === "HEAD") &&
    prefersMarkdown(accept)
  ) {
    const mdUrl = new URL("/llms-full.txt", request.url);
    const mdResponse = await env.ASSETS.fetch(new Request(mdUrl, { method: request.method }));

    if (mdResponse.ok) {
      const headers = new Headers(mdResponse.headers);
      headers.set("Content-Type", "text/markdown; charset=utf-8");
      headers.set("Vary", "Accept");
      headers.set("Link", linkHeader);
      headers.set("X-Content-Source", "llms-full.txt");
      return new Response(request.method === "HEAD" ? null : mdResponse.body, {
        status: 200,
        headers,
      });
    }
  }

  const response = await context.next();
  const headers = new Headers(response.headers);
  const existingVary = headers.get("Vary");
  headers.set("Vary", existingVary ? `${existingVary}, Accept` : "Accept");
  headers.append("Link", linkHeader);

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

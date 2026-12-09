# Sri Omkar D — Senior Data Engineer & Agentic AI Engineer ([sriomkar.com](https://sriomkar.com))

Data engineering & Agentic AI portfolio hosted on Cloudflare Pages at **[sriomkar.com](https://sriomkar.com)** — featuring enterprise ETL/Lakehouse case studies, a live MCP-backed **"Ask about Omkar"** AI assistant drawer, and an AI-friendly dual-delivery layer (`/llms.txt`, `/llms-full.txt`, and `Accept: text/markdown` content negotiation).

---

## Live Production Ecosystem

| Surface | URL | Purpose |
| --- | --- | --- |
| **Portfolio & AI Assistant** | [https://sriomkar.com](https://sriomkar.com) | Primary engineering portfolio, case studies, career history, verified certifications, and live "Ask about Omkar" chat drawer |
| **Jobs Intelligence Dashboard** | [https://jobs.sriomkar.com](https://jobs.sriomkar.com) | Production AI-agent platform tracking 2,300+ jobs end-to-end (`de-job-intelligence`), AI Skill Gap Audit, FinOps telemetry, and Market Intelligence drawer |
| **Self-Hosted LLM Gateway** | [https://llm.sriomkar.com](https://llm.sriomkar.com) | Self-hosted inference gateway (Cloudflare Tunnel → Open WebUI / Ollama / `llama.cpp`) powering the live AI agents connected to both **sriomkar.com** and **jobs.sriomkar.com**, paired with quota-aware Gemini → Groq failover |
| **MCP Server** | [https://mcp.sriomkar.com](https://mcp.sriomkar.com) | 17-tool OAuth 2.1 JSON-RPC 2.0 Model Context Protocol server + public read-only MCP endpoint at [`/public/mcp`](https://mcp.sriomkar.com/public/mcp) |
| **Countdown Lock Screen Showcase** | [https://sriomkar.com/countdown-lock-screen/](https://sriomkar.com/countdown-lock-screen/) | Interactive 8-stage pipeline map for the live `/lockscreen` endpoint & Android wallpaper app |

---

## AI-Friendly Dual Delivery (`sriomkar.com`)

AI agents and crawlers can consume the portfolio without HTML/CSS bloat:
- **Curated AI Index:** [`https://sriomkar.com/llms.txt`](https://sriomkar.com/llms.txt)
- **Complete Markdown Portfolio:** [`https://sriomkar.com/llms-full.txt`](https://sriomkar.com/llms-full.txt)
- **Structured Data:** `ProfilePage` + `Person` JSON-LD embedded in [`index.html`](index.html) (`TechArticle` JSON-LD on [`countdown-lock-screen/index.html`](countdown-lock-screen/index.html))
- **Content Negotiation:** [`functions/index.js`](functions/index.js) serves `llms-full.txt` (`Content-Type: text/markdown; charset=utf-8`, `Vary: Accept`) whenever a request specifies `Accept: text/markdown`:

```bash
# Fetch curated AI index
curl -i https://sriomkar.com/llms.txt

# Request Markdown directly from root URL
curl -i -H "Accept: text/markdown" https://sriomkar.com/

# Confirm JSON-LD structured data in HTML
curl -s https://sriomkar.com/ | grep "application/ld+json"
```

---

## Verified Certifications

- **[Databricks Certified Data Engineer Professional](https://credentials.databricks.com/7c94842e-e9d8-47b6-9e4c-b4dc21060d4b#acc.qFTuo0sM)** — Databricks Academy (Dec 2026 – Dec 2028)
- **[AWS Certified Solutions Architect – Associate](https://www.credly.com/badges/019a192d-fb81-4a58-a612-a1226630e8e5/public_url)** — Amazon Web Services (AWS)

---

## Connect

- **Portfolio:** [sriomkar.com](https://sriomkar.com)
- **Jobs Dashboard:** [jobs.sriomkar.com](https://jobs.sriomkar.com)
- **LLM Gateway:** [llm.sriomkar.com](https://llm.sriomkar.com)
- **LinkedIn:** [linkedin.com/in/sri-omkar-58r4r4r8](https://www.linkedin.com/in/sri-omkar-58r4r4r8)
- **Email:** [sri.omkar.d@gmail.com](mailto:sri.omkar.d@gmail.com)

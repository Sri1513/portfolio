# Sri Omkar D — Senior Data Engineer & Agentic AI Engineer

Currently **Data Engineer @ Optum** *(Oct 2025 – Present · Florida, USA)* with **7+ years** building enterprise ETL modernizations, cloud data lakehouses (AWS, Azure, GCP, Databricks, Snowflake), and production LLM / Model Context Protocol (MCP) agent systems behind human review gates.

- **Portfolio & AI Assistant:** [sriomkar.com](https://sriomkar.com)
- **Jobs Intelligence Dashboard:** [jobs.sriomkar.com](https://jobs.sriomkar.com)
- **Self-Hosted LLM Gateway (powering portfolio & dashboard agents):** [llm.sriomkar.com](https://llm.sriomkar.com)
- **MCP Server:** [mcp.sriomkar.com](https://mcp.sriomkar.com) (Public read-only: [mcp.sriomkar.com/public/mcp](https://mcp.sriomkar.com/public/mcp))

---

## Where I Work & Career Timeline

| Role | Company / Client | Tenure | Focus & Verified Production Proof |
| --- | --- | --- | --- |
| **Data Engineer** *(Current)* | **Optum** *(Florida, USA)* | **Oct 2025 – Present** | Migrating **30+ legacy ETL workflows** (12 SSIS, 22 IBM DataStage) → AWS Glue, PySpark, Lambda, S3, Redshift; **50% nightly load cut (7:30 AM → 3:00 AM)**; real-time Kafka CDC + HIPAA/HITRUST PHI masking & dual-run parity sign-off |
| Data Engineer | **Akkodis (Herc Rentals Inc.)** *(Florida, USA)* | Nov 2024 – Sep 2025 | Near-real-time Kinesis + Databricks Structured Streaming + Auto Loader/DLT over **50,000+ fleet units**; **25–30% daily batch cut** & **30–40% rerun effort cut**; fixed null `equipment_id` Spark skew (45 min → <2 min) |
| Data Engineer | **Quess Corp (Blue Yonder India Pvt Ltd.)** | June 2022 – July 2023 | Async FastAPI + SQLAlchemy ERP ingestion into ADLS Gen2; Azure Databricks PySpark (**25–30% batch cut**); Azure → GCP/GCS Lakehouse & Pub/Sub replatforming; Snowflake/Exasol tuning |
| Data Engineer | **Trigent Software (Accenture Solutions Pvt Ltd.)** | Jan 2020 – June 2022 | Ab Initio → AWS S3/Glue/Redshift modernization; Spark UI bottlenecks, salting, AQE & broadcast joins cutting banking pipeline runtime **35–40%** |
| ETL Developer | **Experis IT (Thomson Reuters)** | June 2017 – Sep 2019 | SQL Server → AWS S3 extraction via Sqoop/EMR; Glue & PySpark pipelines for sales & revenue analytics in Redshift/Athena |

---

## Verified Certifications

| Badge | Certification | Issuer | Validity & Verification |
| :-: | --- | --- | --- |
| <img src="./assets/databricks-de-pro-badge.png" width="72" alt="Databricks Certified Data Engineer Professional"> | **Databricks Certified Data Engineer Professional** | Databricks Academy | **Issued:** Dec 3, 2026 · **Valid:** Dec 3, 2028<br>**Credential ID:** `202466271`<br>[Verify Credential via Accredible →](https://credentials.databricks.com/7c94842e-e9d8-47b6-9e4c-b4dc21060d4b#acc.qFTuo0sM) |
| <img src="./assets/cert-badge.png" width="72" alt="AWS Certified Solutions Architect – Associate"> | **AWS Certified Solutions Architect – Associate** | Amazon Web Services (AWS) | Active Credential<br>[Verify Credential via Credly →](https://www.credly.com/badges/019a192d-fb81-4a58-a612-a1226630e8e5/public_url) |

---

## Live Systems & Project Proofs

| System / Repo | Live Endpoint / Link | Verifiable Production Proof |
| --- | --- | --- |
| **Portfolio & AI Dual-Delivery (`portfolio`)** | [sriomkar.com](https://sriomkar.com) | Live *"Ask about Omkar"* SSE drawer (`jobs.sriomkar.com/api/portfolio-chat/stream`); dual-delivery `Accept: text/markdown`, [`/llms.txt`](https://sriomkar.com/llms.txt), [`/llms-full.txt`](https://sriomkar.com/llms-full.txt), and `ProfilePage` + `Person` JSON-LD |
| **Jobs Intelligence Platform (`de-job-intelligence`)** | [jobs.sriomkar.com](https://jobs.sriomkar.com) · [mcp.sriomkar.com](https://mcp.sriomkar.com) · [Repo](https://github.com/Sri1513/de-job-intelligence) | **2,300+ jobs tracked end-to-end**; **17-tool** OAuth 2.1 Starlette JSON-RPC 2.0 MCP server + public read-only MCP at [`/public/mcp`](https://mcp.sriomkar.com/public/mcp); `pgvector` HNSW + GIN `tsvector` Hybrid RAG (`RRF_K = 60`) + LangGraph; **878+ Pytest tests** + **RAGAS `>= 0.85`** eval gate; human review gate (`SELECT ... FOR UPDATE SKIP LOCKED`) |
| **Self-Hosted LLM Gateway** | [llm.sriomkar.com](https://llm.sriomkar.com) | Self-hosted inference gateway (Cloudflare Tunnel → Open WebUI / Ollama / `llama.cpp`) **powering the live AI agents connected to both `sriomkar.com` and `jobs.sriomkar.com`**, paired with quota-aware Gemini → Groq failover (`scout.llm_telemetry_ledger`) |
| **Talent Pulse Lakehouse (`talent-pulse-lakehouse`)** | [Repo](https://github.com/Sri1513/talent-pulse-lakehouse) | Config-driven Medallion (Bronze/Silver/Gold) lakehouse on **Apache Spark 4.2 + Delta Lake 4.4 + dbt Core** feeding market trend marts on `jobs.sriomkar.com`; quarantine rule catching ~19% missing-description postings without silent drops |
| **Deadline, On Lock (`countdown-lock-screen` + `job-lockscreen-wallpaper`)** | [Flow Map](https://sriomkar.com/countdown-lock-screen/) · [Live Screen](https://jobs.sriomkar.com/lockscreen) · [Android Repo](https://github.com/Sri1513/job-lockscreen-wallpaper) | Live ticking countdown endpoint (`/lockscreen` + `/api/lockscreen/current`), database-driven milestone check-offs, Gemini/MCP pinning, and an auto-following Android live wallpaper app |
| **ShipGate (`shipgate`)** | [Repo](https://github.com/Sri1513/shipgate) | Atlassian Rovo Agent (`rovo:agent`), Rovo MCP (`rovo:mcp`), and Forge SQL release-readiness reviewer returning cited `[E1…En]` SHA-256 evidence checklists (`READY` / `BLOCKED` / `CONDITIONAL` / `UNKNOWN`) for Jira Fix Versions |
| **FleetPulse Lakehouse (`fleetpulse-lakehouse`)** | [Repo](https://github.com/Sri1513/fleetpulse-lakehouse) | Metadata-driven PySpark + MinIO + Parquet/Delta Medallion pipeline processing 11 OLTP rental tables |

---

## AI-Friendly Dual Delivery (`sriomkar.com`)

```bash
# Curated AI agent index
curl -i https://sriomkar.com/llms.txt

# Request full portfolio as plain Markdown from root URL
curl -i -H "Accept: text/markdown" https://sriomkar.com/

# Confirm Person + Certification JSON-LD in HTML
curl -s https://sriomkar.com/ | grep "application/ld+json"
```

---

## Connect

- **Portfolio:** [sriomkar.com](https://sriomkar.com)
- **Jobs Dashboard:** [jobs.sriomkar.com](https://jobs.sriomkar.com)
- **LLM Gateway:** [llm.sriomkar.com](https://llm.sriomkar.com)
- **LinkedIn:** [linkedin.com/in/sri-omkar-58r4r4r8](https://www.linkedin.com/in/sri-omkar-58r4r4r8)
- **Email:** [sri.omkar.d@gmail.com](mailto:sri.omkar.d@gmail.com)

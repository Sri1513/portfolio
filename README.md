# Sri Omkar D — Senior Data Engineer & Agentic AI Engineer

7+ years of experience designing, modernizing, and operating enterprise ETL pipelines, multi-cloud data lakehouses, and production Model Context Protocol (MCP) & LLM agent systems behind human review gates.

---

## Profile Overview — What I Work On (Current & Career)

Across enterprise healthcare, fleet telematics, supply chain, financial compliance, and revenue analytics platforms, my work spans the full data & AI lifecycle:

- **Legacy ETL → Cloud Modernization (Current & Career):** Reverse-engineering legacy **IBM DataStage**, **Microsoft SSIS**, and **Ab Initio** jobs (dependency mapping, embedded business rules, source-to-target reconciliation) and rebuilding them onto **AWS**, **Azure**, and **GCP** native pipelines (**PySpark**, **AWS Glue**, **Lambda**, **S3**, **Redshift**), cutting nightly batch load runtimes by **50% (7:30 AM → 3:00 AM)** with parallel dual-run parity sign-off.
- **Streaming & Lakehouse Engineering:** Building near-real-time CDC & telemetry ingestion pipelines using **Apache Kafka**, **AWS Kinesis**, **Azure Event Hubs**, and **GCP Pub/Sub** into **Databricks** (**Structured Streaming**, **Auto Loader**, **Delta Live Tables**) Medallion layers (`Bronze → Silver → Gold`) under **Unity Catalog**, reducing daily batch runtimes **25–30%** and pipeline rerun effort **30–40%**.
- **Distributed Compute & Performance Tuning:** Diagnosing **Spark UI** bottlenecks, partition skew, and shuffle overhead; applying key salting, **Adaptive Query Execution (AQE)**, broadcast hash joins, and warehouse query profiling across **Snowflake**, **Redshift**, **Teradata**, and **Exasol** (**35–40% runtime reduction**).
- **Security, Governance & Quality:** Implementing **HIPAA / HITRUST** compliance with dynamic PHI/ePHI masking, **RBAC**, automated schema-drift & quarantine checks, and end-to-end data lineage.
- **Production Agentic AI & MCP Systems:** Shipping **Model Context Protocol (MCP)** servers, **`pgvector` Hybrid RAG**, **LangGraph** workflows, automated **RAGAS** eval gates, and a self-hosted LLM gateway ([`llm.sriomkar.com`](https://llm.sriomkar.com)) powering live agents across my portfolio and jobs intelligence dashboard.

---

## Technologies I Have Worked On

| Domain | Technologies & Tools |
| --- | --- |
| **Languages & Querying** | Python (3.12), SQL (T-SQL, PL/SQL, Spark SQL, HiveQL), UNIX Shell / Bash |
| **ETL & Data Integration** | IBM DataStage (Parallel / Server / Sequence), Microsoft SSIS, Ab Initio, AWS Glue, Apache Sqoop, SQL Server Agent, CDC, Source-to-Target Data Mapping |
| **Big Data, Streaming & Lakehouse** | Apache Spark, PySpark (AQE, Data Salting, Broadcast Joins), Databricks (AWS, Azure & GCP), Delta Lake, Delta Live Tables (DLT), Auto Loader, Unity Catalog, Apache Kafka, AWS Kinesis, Azure Event Hubs, GCP Pub/Sub |
| **Cloud Platforms** | AWS (`S3`, `Glue`, `Glue Data Catalog`, `Redshift`, `Lambda`, `Athena`, `EMR`, `Kinesis`, `IAM`, `CloudWatch`), Microsoft Azure (`ADLS Gen2`, `Azure Databricks`, `Key Vault`, `Monitor`), GCP (`Google Cloud Storage`, `Databricks on GCP`, `Storage Transfer Service`, `Pub/Sub`), Cloudflare Pages & Tunnels |
| **Databases, Warehouses & Modeling** | PostgreSQL (`Psycopg 3`, `pgvector` HNSW + GIN), Snowflake, Amazon Redshift, Teradata, Oracle OLTP, SQL Server, IBM DB2, Exasol, MinIO (S3), Dimensional Modeling (Star / Snowflake Schema, SCD Type 2), Medallion Architecture |
| **Orchestration, APIs & DevOps** | Apache Airflow, dbt Core, FastAPI, SQLAlchemy, Starlette / Uvicorn, Docker, Terraform, Git, GitHub Actions, Jenkins, Control-M, Atlassian Forge |
| **AI, RAG & Agentic Systems** | Model Context Protocol (`MCP`, JSON-RPC 2.0, OAuth 2.1), Hybrid RAG (`pgvector` + `tsvector` RRF), LangGraph, RAGAS Evals, Ollama, `llama.cpp`, Open WebUI, Gemini API, Groq API |
| **Governance, Quality & BI** | HIPAA, HITRUST CSF, PHI Data Masking, RBAC, Data Lineage, Dual-Run Parity Validation, Quarantine Pipelines, Qlik Sense, Tableau, Power BI |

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
| **Talent Pulse Lakehouse (`talent-pulse-lakehouse`)** | [Repo](https://github.com/Sri1513/talent-pulse-lakehouse) | Config-driven Medallion (Bronze/Silver/Gold) lakehouse on **Apache Spark 4.2 + Delta Lake 4.4 + dbt Core** feeding market trend marts on `jobs.sriomkar.com`; quarantine rule isolating ~19% missing-description postings without silent drops |
| **Deadline, On Lock (`countdown-lock-screen` + `job-lockscreen-wallpaper`)** | [Flow Map](https://sriomkar.com/countdown-lock-screen/) · [Live Screen](https://jobs.sriomkar.com/lockscreen) · [Android Repo](https://github.com/Sri1513/job-lockscreen-wallpaper) | Live ticking countdown endpoint (`/lockscreen` + `/api/lockscreen/current`), database-driven milestone check-offs, Gemini/MCP pinning, and an auto-following Android live wallpaper app |
| **ShipGate (`shipgate`)** | [Repo](https://github.com/Sri1513/shipgate) | Atlassian Rovo Agent (`rovo:agent`), Rovo MCP (`rovo:mcp`), and Forge SQL release-readiness reviewer returning cited `[E1…En]` SHA-256 evidence checklists (`READY` / `BLOCKED` / `CONDITIONAL` / `UNKNOWN`) for Jira Fix Versions |
| **FleetPulse Lakehouse (`fleetpulse-lakehouse`)** | [Repo](https://github.com/Sri1513/fleetpulse-lakehouse) | Metadata-driven PySpark + MinIO + Parquet/Delta Medallion pipeline processing 11 OLTP rental tables |
| **Enterprise Production Benchmarks** | [Portfolio Case Studies](https://sriomkar.com/#projects) | **50% nightly load cut** (`7:30 AM → 3:00 AM`) across 30+ SSIS/DataStage → AWS migrations; **25–30% daily batch cut** & **30–40% rerun effort cut** over 50k+ IoT streaming units (including null `equipment_id` Spark skew fix `45 min → <2 min`); **35–40% runtime cut** via Spark UI, salting, AQE & broadcast joins |

---

## Full Profile, Work History & Connect

For full employment history, architectural case studies, and interactive Q&A, visit my portfolio or LinkedIn:

- 🌐 **Portfolio:** [https://sriomkar.com](https://sriomkar.com)
- 💼 **LinkedIn:** [https://www.linkedin.com/in/sri-omkar-58r4r4r8](https://www.linkedin.com/in/sri-omkar-58r4r4r8)
- 🧭 **Jobs Intelligence Dashboard:** [https://jobs.sriomkar.com](https://jobs.sriomkar.com)
- 🤖 **Self-Hosted LLM Gateway:** [https://llm.sriomkar.com](https://llm.sriomkar.com)
- 📫 **Email:** [sri.omkar.d@gmail.com](mailto:sri.omkar.d@gmail.com)

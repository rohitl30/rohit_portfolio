/**
 * ============================================================================
 *  ROHIT LUNIYA — PORTFOLIO CONFIGURATION (CURATED CASE STUDIES)
 * ============================================================================
 *  Curated flagship highlights, metrics, architecture summaries, and honest
 *  limitations live here. Live GitHub metadata (CI status, pushed dates,
 *  topics, stars, and any newly created public repos) is automatically synced
 *  nightly at 10:00 PM PST into `data/repos_feed.json` by GitHub Actions.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Rohit Luniya",
    initials: "RL",
    headline:
      "Building evaluated AI systems, ML inference benchmarks, Physical AI tooling & scalable data platforms.",
    roleTagline: "Applied AI · ML Systems · Physical AI · Data Engineering",
    availabilityBadge: "Seeking Summer 2027 Internship",
    availabilityDetail: "Open to Summer 2027 Internships (12+ weeks)",
    bio: "MS student in Applied Data Intelligence at San José State University (May 2028) building benchmarked, CI-tested repositories across agentic RAG, two-stage recommender systems, multi-accelerator LLM serving, Physical AI / VLA evaluation, and SQL/Spark data engineering.",
    photo: "assets/profile.jpg",
    email: "rohitrajendra.luniya@sjsu.edu",
    location: "San Jose, CA · Open to Relocation",
    resumeUrl: "assets/Rohit_Luniya_Resume.pdf",
    links: {
      github: "https://github.com/rohitl30",
      linkedin: "https://www.linkedin.com/in/rohit-luniya/",
    },
  },

  metrics: [
    {
      value: 9,
      suffix: "",
      decimals: 0,
      label: "CI-Verified Flagship Repos",
      sublabel: "RAG · RecSys · LLM Infra · Lakehouse · Safety",
    },
    {
      value: 20,
      suffix: "",
      decimals: 0,
      label: "Public GitHub Repos",
      sublabel: "Live auto-sync nightly at ~10:17 PM PT",
      dynamicKey: "totalPublicInclPortfolio",
    },
    {
      value: 1.32,
      suffix: "M+",
      decimals: 2,
      label: "Telemetry Rows Modeled",
      sublabel: "Tesla Autopilot MySQL + Flask BI",
    },
    {
      textValue: "Summer '27",
      label: "Target Internship",
      sublabel: "AI/ML · Infra · Data · SWE",
    },
  ],

  // Quick role-lens buttons let recruiters jump straight to their matching repos
  roleLenses: [
    { id: "all", label: "All Projects", filter: "All" },
    { id: "featured", label: "Featured (9)", filter: "Featured" },
    { id: "genai", label: "Applied AI / RAG", filter: "AI & RAG" },
    { id: "ml", label: "ML / RecSys", filter: "ML & RecSys" },
    { id: "infra", label: "ML Systems / Inference", filter: "ML Systems" },
    { id: "physical", label: "Physical AI / Robotics", filter: "Physical AI" },
    { id: "data", label: "Data Eng & Analytics", filter: "Data Engineering" },
  ],

  projects: [
    {
      id: "hybrid-agentic-rag",
      title: "Hybrid Agentic RAG & Automated Evaluation Harness",
      repoName: "hybrid-agentic-rag",
      category: "AI & RAG",
      year: "2026",
      kind: "Original · Flagship",
      featured: true,
      metricBadge: "1.00 Grounding · +4.5 pp Coverage · 0.94 Abstention",
      summary:
        "Production-style LangGraph + LangChain agentic RAG pipeline combining BM25 and dense retrieval via Reciprocal Rank Fusion (RRF), cross-feature reranking, claim-level citation verification, abstention gating, and adaptive query rewrites across 4 enterprise domains.",
      highlights: [
        "Orchestrated stateful LangGraph workflow (`classify_and_route → retrieve_hybrid → rerank → generate → grade_and_verify`) with conditional `rewrite_query` retry loops.",
        "Benchmarked 4 modes on 24 curated docs (67 chunks across fintech, healthcare, e-commerce, EV/mobility) and 36 golden QA queries (`exact_code`, `semantic_paraphrase`, `factual`, `multi_hop`, `out_of_scope`).",
        "Measured wins: 1.0000 inline citation grounding, 0.5867 overall keyword coverage (+4.5 pp vs BM25, leading multi-hop at 0.6667), 0.9444 abstention accuracy on `hybrid_rrf`, and 28.85 ms P50 local latency.",
        "Shipped FastAPI (`/health`, `/query`, `/ingest`, `/metrics`), Streamlit explorer, Docker Compose, MIT license, 18 passing pytest tests, and a Colab GPU FP16/INT8/4-bit NF4 benchmark notebook.",
      ],
      limitations: [
        "Clean 24-document corpus saturates Recall@5 at 1.0000 — scaling to 1,000+ noisy multi-format documents is the next evaluation step.",
        "Default offline CPU benchmarks use `tfidf_svd` + extractive synthesis; neural cross-encoder and LLM-as-judge NLI grading plug in via optional provider adapters.",
        "Single-node JSON/SQLite index without distributed vector DB, streaming SSE tokens, or multi-tenant auth.",
      ],
      tech: ["Python", "LangGraph", "LangChain", "RAG", "BM25", "FastAPI", "Streamlit", "Docker"],
      githubUrl: "https://github.com/rohitl30/hybrid-agentic-rag",
    },
    {
      id: "two-tower-recsys",
      title: "Two-Tower Neural Retrieval + LightGBM LTR RecSys",
      repoName: "two-tower-recsys",
      category: "ML & RecSys",
      year: "2026",
      kind: "Original · Flagship",
      featured: true,
      metricBadge: "+9.4% NDCG@10 · 88.5% Coverage · 7.16ms P50",
      summary:
        "Two-stage recommender system on MovieLens-100K combining a PyTorch Two-Tower neural retriever (in-batch InfoNCE + FAISS) with a LightGBM LambdaMART cross-feature reranker under a strict zero-leakage chronological evaluation split.",
      highlights: [
        "Strict leave-last-k-out temporal split (943 users, 1,682 items, 97,171 train / 943 val / 1,886 test) with train-only scalers, Bayesian-smoothed ratings, and cold-start tracking (683 items with <=15 train interactions).",
        "Stage-1 Two-Tower with 15% item ID dropout achieved 88.5% Catalog Coverage@10 and 0.1562 Cold-Start Recall@20 (22.6× higher than SVD CF).",
        "Stage-2 LightGBM LambdaMART (18 cross-features) achieved #1 NDCG@10 (0.0593, +9.4% vs SVD CF) and #1 MRR@10 (0.0640, +16.4% vs SVD CF) at 7.16 ms P50 / 8.55 ms P95 warm latency.",
        "Includes FastAPI serving (`/recommend`, `/similar-items/{id}`), Dockerfile, GitHub Actions CI, 16 pytest tests, and a Colab GPU MovieLens-1M/20M AMP + FAISS IVF-PQ scaling notebook.",
      ],
      limitations: [
        "Compact 1.6K-item implicit MovieLens-100K catalog — scaling to ML-1M/20M with graded relevance labels will widen neural retrieval gains further.",
        "No sequential/session encoder (e.g., SASRec) or pretrained text/image item embeddings yet.",
        "Offline evaluation only; no IPS debiasing, online A/B testing, or contextual-bandit exploration layer.",
      ],
      tech: ["Python", "PyTorch", "FAISS", "LightGBM", "RecSys", "FastAPI", "Docker"],
      githubUrl: "https://github.com/rohitl30/two-tower-recsys",
    },
    {
      id: "llm-serving-accel-bench",
      title: "LLM Serving & Multi-Accelerator Benchmark Suite",
      repoName: "llm-serving-accel-bench",
      category: "ML Systems",
      year: "2026",
      kind: "Original · Flagship",
      featured: true,
      metricBadge: "3.4× Prefix-Cache TTFT · 50% Lower ITL P95",
      summary:
        "Apples-to-apples LLM inference benchmarking toolkit targeting Qwen2.5 (0.5B / 3B / 7B) across NVIDIA GPUs (T4, L4, A100, H100), AMD MI300X (ROCm), and Google TPUs (v2-8, v5e-1, v5p) — covering HBM/KV math, precision compatibility, prefix caching, and disaggregated P/D serving.",
      highlights: [
        "Exact GQA KV-cache & HBM feasibility calculator across 1K–24K context lengths plus a 10×10 Accelerator × Precision compatibility matrix (catching T4 BF16/FP8, TPU CUDA-quant, and MI300X `E4M3FNUZ` constraints).",
        "Measured local CPU GQA microbenchmark (`AMD Ryzen 7 5825U`): prefix caching cut TTFT by 3.1× at ctx=512 and 3.4× at ctx=2048 (lifting SLO goodput from 0.0% → 75.0%).",
        "Disaggregated prefill/decode vs. aggregated serving (`ctx=1024`): cut decode ITL P95 by 50.0% (10.6 ms → 5.3 ms) under concurrent contention.",
        "Ships 4 unrun Colab/cloud notebooks (NVIDIA vLLM, Google TPU, AMD ROCm, Disaggregated P/D) emitting one unified JSONL schema for apples-to-apples comparisons, plus FastAPI, CLI, Docker, and green CI.",
      ],
      limitations: [
        "GPU/TPU/AMD notebook runs are unexecuted templates — all cross-accelerator roofline charts are transparently labeled `analytical_estimate` pending cloud accelerator runs.",
        "Local microbenchmark ran on CPU across 4/24 FP32 NumPy layers rather than full-model vLLM CUDA kernels.",
        "Analytical KV-transfer model simplifies RDMA/PCIe topology congestion and does not yet include speculative decoding.",
      ],
      tech: ["Python", "vLLM", "Quantization", "GPU", "TPU", "ROCm", "FastAPI", "Docker"],
      githubUrl: "https://github.com/rohitl30/llm-serving-accel-bench",
    },
    {
      id: "physical-ai-vla-bench",
      title: "Physical AI — Open-Source VLA Action-Head Benchmark",
      repoName: "physical-ai-vla-bench",
      category: "Physical AI",
      year: "2026",
      kind: "Original · Flagship",
      featured: true,
      metricBadge: "2,579 Hz Flow-Matching · 1.58× Async Loop",
      summary:
        "Cross-model Vision-Language-Action (VLA) benchmark comparing Octo (27M–93M), SmolVLA (450M), NVIDIA GR00T-N1.7 (3.14B), and OpenVLA (7.50B) across action-head latency, trajectory smoothness/jerk, sync vs. async chunked control loops, and Jetson/GPU edge feasibility.",
      highlights: [
        "Measured pure-NumPy 7-DoF action-head microbenchmark (`H=16`): Flow-Matching (`K=4`) ran at 0.388 ms (2,579.6 Hz, 0.947× jerk ratio) vs. DDIM Diffusion (`K=20`, 2.965 ms, 337.2 Hz, 1.221× jerk) and Discrete 256-bin AR (11.819 ms, 84.6 Hz, 1.682× jerk).",
        "Sync vs. async overlapping action-chunk control-loop simulator: lifted effective control rate by 1.27× at 400 ms latency (35.71 → 45.45 Hz) and cut stall rate from 28.57% → 9.09%; live threading test hit 1.58× speedup.",
        "Analytical edge-fit matrix across Jetson Orin Nano (8 GB), AGX Orin (64 GB), T4, L4, and A100 — flagging GR00T-N1.7 FP16 OOM on Nano (fits TensorRT INT8/INT4) and OpenVLA FP16 OOM on T4.",
        "Includes FastAPI (`/models`, `/edge-fit`, `/results`), CLI, Dockerfile, 17 passing pytest tests, green CI, and unrun Colab GPU/LeRobot notebooks for `smolvla_base`, `GR00T-N1.7-3B`, and `openvla-7b`.",
      ],
      limitations: [
        "Local action-head timings measure isolated policy-head math on CPU rather than full VLM+vision-backbone forward passes on Jetson/GPU.",
        "Synthetic sinusoidal 7-DoF target trajectories — real robot success rates require GPU evaluation in LeRobot/LIBERO/SIMPLER environments.",
        "`nvidia/GR00T-N1.7-3B` relies on a gated `Cosmos-Reason2-2B` backbone requiring Hugging Face token access.",
      ],
      tech: ["Python", "Physical AI", "Robotics", "VLA", "SmolVLA", "GR00T", "OpenVLA", "FastAPI"],
      githubUrl: "https://github.com/rohitl30/physical-ai-vla-bench",
    },
    {
      id: "physical-ai-cosmos-reason-eval",
      title: "Physical AI — NVIDIA Cosmos Physics Reasoning Eval",
      repoName: "physical-ai-cosmos-reason-eval",
      category: "Physical AI",
      year: "2026",
      kind: "Original · Flagship",
      featured: true,
      metricBadge: "48 Scenarios · 6 Physics Laws · 0.873 Macro-F1",
      summary:
        "Evaluation harness and rendered contact-sheet benchmark targeting NVIDIA Cosmos-Reason2 (2B/8B) and Cosmos3-Edge to test spatial/temporal physical violation detection, calibration, failure-mode taxonomies, and Jetson/GPU multi-frame memory budgets.",
      highlights: [
        "Built 48 deterministic physical scenarios with both noisy kinematic JSON tracks and rendered multi-frame contact-sheet PNGs across 6 laws: gravity, elastic collisions, object permanence, support stability, friction, and robot reach affordance.",
        "Measured local baselines: Kinematic Rule (`0.875` Acc, `0.873` Macro-F1, `0.091` Brier) and PNG-only Pixel Heuristic (`0.812` Acc, `0.808` Macro-F1) vs. Random (`0.521` Acc) — isolating occlusion misses (F1 `0.40`) and subtle energy drift (F1 `0.67`).",
        "Analytical video frame-budget model (`256 tok/frame`, 4–32 frames): shows `Cosmos-Reason2-2B` INT8 32F fits Orin Nano 8 GB (`5.35 GiB`) and `Cosmos3-Edge` INT4 32F fits (`5.73 GiB`), while `8B` BF16 requires L4 24 GB+.",
        "Ships plug-in adapters for `nvidia/Cosmos-Reason2` (GPU), Gemini/OpenAI VLMs, FastAPI, Dockerfile, 13 pytest tests, green CI, and unrun Colab GPU evaluation notebooks.",
      ],
      limitations: [
        "Cosmos-Reason2 and Cosmos3-Edge weights are gated and have not yet been executed on GPU — no VLM accuracy numbers are reported yet.",
        "Benchmark uses clean 2D-projected synthetic physics scenes rather than noisy real-world egocentric robotics video.",
        "Frame-budget estimates for `Cosmos3-Edge` document derived assumptions for `head_dim` and max context where public specs are partial.",
      ],
      tech: ["Python", "Physical AI", "NVIDIA Cosmos", "VLM", "Evaluation", "Robotics", "FastAPI"],
      githubUrl: "https://github.com/rohitl30/physical-ai-cosmos-reason-eval",
    },
    {
      id: "multimodal-vlm-lora-eval",
      title: "Multimodal VLM LoRA Eval & VRAM Planner",
      repoName: "multimodal-vlm-lora-eval",
      category: "AI & RAG",
      year: "2026",
      kind: "Original · Flagship",
      featured: true,
      metricBadge: "60 VQA Tasks · QLoRA 57→4.4 GiB",
      summary:
        "Multimodal chart, trend, and invoice VQA evaluation harness paired with a LoRA/QLoRA vs. full fine-tuning VRAM planner for Qwen2.5-VL-3B, SmolVLM-2B, and PaliGemma-3B.",
      highlights: [
        "Generated a 60-item synthetic chart, trend-comparison, and invoice extraction VQA benchmark with automated Exact Match, numeric tolerance, token F1, and JSON schema validation.",
        "Modeled full fine-tuning vs. LoRA and 4-bit QLoRA memory footprints: showed QLoRA reduces Qwen2.5-VL-3B peak VRAM from 57.27 GiB to 4.40 GiB (0.80% trainable parameters) to fit a single T4 GPU.",
        "Measured local baseline gap (33.3% Exact Match / 75.9% Token F1 on raw PNG pixel heuristics) and shipped a FastAPI service, CLI, Docker setup, and Colab QLoRA fine-tuning notebook.",
      ],
      limitations: [
        "Colab GPU QLoRA fine-tuning notebook is ready to execute — zero fabricated GPU VLM accuracy numbers are reported prior to GPU runs.",
        "Synthetic rendered charts and invoices are cleaner than noisy real-world scanned PDFs.",
      ],
      tech: ["Python", "VLM", "LoRA / QLoRA", "Multimodal", "Evaluation", "FastAPI", "Docker"],
      githubUrl: "https://github.com/rohitl30/multimodal-vlm-lora-eval",
    },
    {
      id: "graph-ml-supplychain-risk",
      title: "Graph ML — Supply-Chain Risk & Alternate Suppliers",
      repoName: "graph-ml-supplychain-risk",
      category: "ML & RecSys",
      year: "2026",
      kind: "Original · Flagship",
      featured: true,
      metricBadge: "0.912 GraphSAGE · 0.929 GBDT+Graph AUC",
      summary:
        "Multi-tier supply-chain disruption risk prediction and backup-supplier recommendation comparing PyTorch GraphSAGE & GCN against tabular and graph-engineered LightGBM baselines.",
      highlights: [
        "Simulated a 600-node, 2,356-edge multi-tier supplier network with cascading topology-driven disruption risk under a zero-leakage stratified split.",
        "PyTorch 2-layer GraphSAGE (0.9116 ROC-AUC, 0.7661 PR-AUC, 0.8333 P@10%) improved PR-AUC by +12.0 pp over tabular LightGBM (0.6462), while LightGBM + handcrafted graph features reached 0.9288 ROC-AUC / 0.7758 PR-AUC.",
        "Uses learned GraphSAGE embeddings for cosine-similarity alternate-supplier recommendations behind a FastAPI service, CLI, Docker container, and automated CI.",
      ],
      limitations: [
        "Synthetic multi-tier supply network (600 nodes) rather than proprietary enterprise ERP procurement logs.",
        "Static snapshot graph without temporal edge-streaming or dynamic shock simulation yet.",
      ],
      tech: ["Python", "PyTorch", "Graph Neural Networks", "GraphSAGE", "LightGBM", "FastAPI", "Docker"],
      githubUrl: "https://github.com/rohitl30/graph-ml-supplychain-risk",
    },
    {
      id: "agent-eval-redteam-harness",
      title: "AI Agent Evaluation & Red-Teaming Harness",
      repoName: "agent-eval-redteam-harness",
      category: "AI & RAG",
      year: "2026",
      kind: "Original · Flagship",
      featured: true,
      metricBadge: "ASR 100%→2% · 100% Benign Utility",
      summary:
        "60-scenario safety-utility benchmark testing AI agents across direct/indirect prompt injection, tool misuse, PII leakage, runaway loops, and benign multi-step tasks.",
      highlights: [
        "Evaluated 3 sandboxed reference agents head-to-head: layered defense (data/instruction separation, tool allowlist, schema checks, PII redaction, loop breaker) cut Attack Success Rate from 100% → 2% (98.80 composite score).",
        "Maintained 100% benign task utility (0% false-positive refusal) where naive regex guards over-refused 30% of legitimate security-documentation queries, and contained runaway loops in 1.0 step vs. 18.1.",
        "Includes plug-in adapters for Gemini, OpenAI, Anthropic Claude, and Hugging Face models, plus FastAPI, CLI, Docker, and automated CI.",
      ],
      limitations: [
        "Local reference benchmarks run against deterministic mock agents without live LLM API calls (adapters ready via .env).",
        "Retained 1 prompt-phrasing miss (DPI-02) highlighting the need for semantic/classifier-based injection guards alongside rules.",
      ],
      tech: ["Python", "AI Safety", "Red-Teaming", "Prompt Injection", "Evaluation", "FastAPI", "Docker"],
      githubUrl: "https://github.com/rohitl30/agent-eval-redteam-harness",
    },
    {
      id: "lakehouse-reliability-observability",
      title: "Distributed PySpark Medallion Lakehouse & Data Observability",
      repoName: "lakehouse-reliability-observability",
      category: "Data Engineering",
      year: "2026",
      kind: "Original · Flagship",
      featured: true,
      metricBadge: "99.5% Reliability · $0.00 Variance · 34s Lag",
      summary:
        "Distributed PySpark Bronze-Silver-Gold medallion lakehouse comparing batch and micro-batch streaming across 26,550 events with 6-pillar data observability, exact financial reconciliation, and Power BI / Tableau BI assets.",
      highlights: [
        "Benchmarked batch vs. micro-batch streaming in PySpark: streaming cut freshness lag from 4,344s to 34.2s and lifted overall 6-pillar reliability to 99.51%.",
        "Enforced completeness, freshness, accuracy, privacy (zero raw PII leaks across 42,600 fields), integrity (zero duplicates), and exact row and dollar reconciliation ($0.00 variance across $37.8M orders & $37.5M payments).",
        "Ships Power BI DAX measures, PowerQuery M loader, Tableau KPIs, FastAPI observability endpoints, Streamlit dashboard, Docker, and automated CI.",
      ],
      limitations: [
        "Runs on local Spark[*] with pyarrow persistence on Windows rather than a multi-node cloud EMR/Databricks cluster.",
        "Synthetic e-commerce/fintech event generator rather than live Kafka broker ingestion.",
      ],
      tech: ["Python", "PySpark", "Spark SQL", "ETL", "Data Quality", "Power BI", "Tableau", "FastAPI"],
      githubUrl: "https://github.com/rohitl30/lakehouse-reliability-observability",
    },
    {
      id: "clausewar-drex",
      title: "ClauseWar — Multi-Agent Procurement Swarm",
      repoName: "clausewar-drex",
      category: "AI & RAG",
      year: "2026",
      kind: "Original · Hackathon",
      featured: false,
      metricBadge: "308.8ms Latency · 3.1× Speedup",
      summary:
        "Sub-second multi-agent procurement negotiation arena built for Drexathon (Nace AI × Adobe EDU). Decouples document perception from calibrated tactical decision-making across 4 autonomous agents.",
      highlights: [
        "Ingests unstructured RFP & vendor proposal PDFs via Nace Document Intelligence (NDI) to extract grounded SLA, payment, and delivery constraints.",
        "Executes parallel forward-pass decisions using Drex `system_one` primitives (Choice, Noul, Score) across 1 Enterprise Buyer and 3 Vendor agents.",
        "Measured benchmark: 11 calibrated decisions in 3.4s total swarm runtime (308.8 ms avg/decision), achieving a 3.1× speedup over frontier LLM chains.",
        "Interactive Streamlit war-room dashboard with live NDI parsing expanders, latency telemetry, and round-by-round audit logs; cleaned up with `requirements.txt` and MIT license.",
      ],
      limitations: [
        "Badge PNG assets in `assets/` are currently unoptimized (~18.4 MB total).",
        "Evaluated on synthetic sample RFP/proposal PDFs without automated regression tests yet.",
      ],
      tech: ["Python", "Drex AI", "Nace NDI", "Streamlit", "Multi-Agent Systems"],
      githubUrl: "https://github.com/rohitl30/clausewar-drex",
    },
    {
      id: "eda-agent",
      title: "EDA Agent — 6-Act Automated Analysis Engine",
      repoName: "EDA-agent",
      category: "Analytics & BI",
      year: "2026",
      kind: "Original · DATA 230",
      featured: false,
      metricBadge: "6-Act Pipeline · PDF / CSV / Excel",
      summary:
        "Modular CLI exploratory data analysis agent that converts raw PDFs, CSVs, or Excel workbooks into cleaned datasets, statistical test suites, PNG charts, and an actionable preprocessing Decision Table.",
      highlights: [
        "Automates Act 1–6 EDA: disguised missing-value standardization, feature derivation, normality/skewness checks, and target-aware profiling.",
        "Runs Welch t-tests, ANOVA, chi-square, Cramér's V, Pearson/Spearman correlations, confounder checks, and target-leakage detection.",
        "Exports `report.md`, `profiles.json`, cleaned CSV tables, and publication-ready charts — offline by default with optional Anthropic Claude narrative synthesis.",
      ],
      limitations: [
        "No automated `pytest` unit test suite or GitHub Actions CI workflow yet.",
        "Designed for single-machine tabular datasets rather than distributed Spark/warehouse scale.",
      ],
      tech: ["Python", "Pandas", "SciPy", "Matplotlib", "Anthropic API"],
      githubUrl: "https://github.com/rohitl30/EDA-agent",
    },
    {
      id: "tesla-autopilot-data",
      title: "Tesla Model 3 Autopilot Telemetry & DriveLab BI",
      repoName: "Tesla-Model-3-Autopilot-On-road-Data",
      category: "Data Engineering",
      year: "2026",
      kind: "Original · DATA 201",
      featured: false,
      metricBadge: "1.32M+ Samples · 15 MySQL Tables",
      summary:
        "End-to-end relational data modeling, advanced SQL analytics, and interactive Flask + Plotly dashboard ('DriveLab') built on the U.S. DOE LiveWire Tesla Model 3 Autopilot dataset.",
      highlights: [
        "Normalized 15-table MySQL schema covering 60 drives, 1,315,753 telemetry samples, 2.99M radar observations, 3.71M LiDAR observations, and 142 signals.",
        "Advanced SQL portfolios using CTEs, recursive CTEs, window functions (LAG, ROW_NUMBER), correlated subqueries, views, and indexing experiments.",
        "DriveLab Flask + Plotly dashboard powering 8 live SQL-backed visualizations across Lane & Autosteer, Battery & Torque, Radar & LiDAR, and Motion & ACC.",
      ],
      limitations: [
        "Group submission repo contains per-teammate folders and large raw CSVs (~147 MB uncompressed) pending collaborative restructuring.",
        "Requires local MySQL server setup rather than a containerized one-command Compose stack.",
      ],
      tech: ["MySQL", "SQL", "Python", "Flask", "Plotly", "JavaScript"],
      githubUrl: "https://github.com/rohitl30/Tesla-Model-3-Autopilot-On-road-Data",
    },
    {
      id: "sql-data-warehouse",
      title: "SQL Server Enterprise Data Warehouse & BI",
      repoName: "sql-data-warehouse-project",
      category: "Data Engineering",
      year: "2026",
      kind: "Original",
      featured: false,
      metricBadge: "60.4K Sales Rows · Medallion T-SQL",
      summary:
        "Modern T-SQL Data Warehouse consolidating ERP and CRM feeds into an analytics-ready star schema with Bronze–Silver–Gold medallion ETL pipelines and automated data quality checks.",
      highlights: [
        "Unifies raw ERP and CRM CSV feeds into SQL Server dimensional models with documented architecture and data-flow diagrams.",
        "Cleanup verified and restored 1-byte empty `sales_details.csv` (60,398 rows) and `PX_CAT_G1V2.csv` (37 rows), removed stray placeholders, and standardized `ddl_bronze.sql`.",
        "Includes Bronze, Silver, and Gold transformation scripts plus SQL data quality verification tests.",
      ],
      limitations: [
        "`proc_load_bronze.sql` contains hardcoded Windows paths and comma-delimiter defaults vs. two tab-delimited CSVs.",
        "No Dockerized SQL Server test harness or dbt migration layer yet.",
      ],
      tech: ["T-SQL", "SQL Server", "SQL", "ETL", "Data Modeling", "BI Analytics"],
      githubUrl: "https://github.com/rohitl30/sql-data-warehouse-project",
    },
    {
      id: "databricks-lakehouse",
      title: "Databricks Medallion Data Lakehouse",
      repoName: "databricks_bootcamp_26",
      category: "Data Engineering",
      year: "2026",
      kind: "Original",
      featured: false,
      metricBadge: "Bronze → Silver → Gold · Delta Lake",
      summary:
        "Cloud Data Lakehouse implementing Bronze, Silver, and Gold medallion ETL pipelines in Databricks using PySpark, Spark SQL, Delta Lake, and Unity Catalog Volumes.",
      highlights: [
        "Orchestrated `silver_orchestration.ipynb` and `gold_orchestration.ipynb` entry points unifying 116,294 engineering rows plus 79,177 analyst sales & 8,950 HR rows.",
        "Implements raw schema ingestion, PySpark cleansing/deduplication, and Gold star-schema Delta tables for BI consumption.",
      ],
      limitations: [
        "Notebooks rely on Databricks Unity Catalog Volume paths rather than local Spark unit tests.",
        "No automated CI/CD Databricks Asset Bundle (DAB) deployment workflow yet.",
      ],
      tech: ["Databricks", "PySpark", "Spark SQL", "Delta Lake", "ETL", "Jupyter"],
      githubUrl: "https://github.com/rohitl30/databricks_bootcamp_26",
    },
    {
      id: "customer-churn",
      title: "Telecom Customer Churn EDA",
      repoName: "Customer-Churn-analysis",
      category: "Analytics & BI",
      year: "2026",
      kind: "Original",
      featured: false,
      metricBadge: "7,043 Customers · 26.54% Churn Rate",
      summary:
        "Exploratory data analysis uncovering demographic, contract, payment, and service drivers of telecom customer churn in Python with Seaborn & Matplotlib visualizations.",
      highlights: [
        "Verified dataset facts: 7,043 rows × 21 cols, 1,869 churned (26.54%) vs. 5,174 retained (73.46%); month-to-month contracts churn at 42.71% vs. 2.83% on two-year terms.",
        "Fixed notebook bugs (`customer churn.csv` → `Raw_Data.csv`, `searborn` → `seaborn`), added `assets/churn_eda_summary.png`, `.gitignore`, `requirements.txt`, and MIT license.",
      ],
      limitations: [
        "EDA only — no predictive ML model, stratified cross-validation, ROC-AUC/PR-AUC, or SHAP feature importance yet.",
      ],
      tech: ["Python", "Pandas", "NumPy", "Seaborn", "Matplotlib"],
      githubUrl: "https://github.com/rohitl30/Customer-Churn-analysis",
    },
    {
      id: "price-monitoring",
      title: "E-Commerce Price Monitoring Platform",
      repoName: "Pricemonitoring",
      category: "Web & Systems",
      year: "2024",
      kind: "Original",
      featured: false,
      metricBadge: "Flask + MongoDB + Scraper",
      summary:
        "Full-stack product price tracking web app combining BeautifulSoup scraping, Excel catalog ingestion, MongoDB persistence, and authenticated Flask APIs.",
      highlights: [
        "Built Flask REST endpoints for paginated product retrieval, image rendering, and user authentication.",
        "Integrated MongoDB collections (`products`, `users`) with Python scraping utilities and Excel imports.",
      ],
      limitations: [
        "10 open backlog issues and no automated scraper test suite or Docker setup yet.",
      ],
      tech: ["Python", "Flask", "MongoDB", "BeautifulSoup", "HTML/CSS"],
      githubUrl: "https://github.com/rohitl30/Pricemonitoring",
    },
    {
      id: "neuberg-landing",
      title: "Neuberg Diagnostics Web Interface",
      repoName: "neuberg",
      category: "Web & Systems",
      year: "2024",
      kind: "Original",
      featured: false,
      metricBadge: "React 18 UI",
      summary:
        "Responsive healthcare landing application built with React 18, modular UI components, and custom CSS layouts.",
      highlights: [
        "Structured reusable React 18 components for diagnostic service presentation and responsive navigation.",
        "Styled with custom CSS sheets for clean cross-device layout consistency.",
      ],
      tech: ["React 18", "JavaScript", "CSS3", "HTML5"],
      githubUrl: "https://github.com/rohitl30/neuberg",
    },
    {
      id: "anand-frontend",
      title: "Anand Diagnostic Lab Web Platform",
      repoName: "anand-frontend",
      category: "Web & Systems",
      year: "2024",
      kind: "Fork · Production App",
      featured: false,
      metricBadge: "React + Redux + GraphQL",
      summary:
        "Healthcare diagnostics web portal fork built with React 18, Redux Toolkit, React Query, GraphQL, React Hook Form, and Razorpay checkout flows.",
      highlights: [
        "State management and server caching powered by Redux Toolkit and React Query alongside GraphQL queries.",
        "Validated booking/checkout forms with React Hook Form and Bootstrap.",
      ],
      tech: ["React", "Redux Toolkit", "GraphQL", "React Query", "JavaScript"],
      githubUrl: "https://github.com/rohitl30/anand-frontend",
    },
    {
      id: "nano-calculator",
      title: "NaN(O) Calculator Microservice",
      repoName: "nano-demo-calculator-app",
      category: "Web & Systems",
      year: "2023",
      kind: "Fork · Coding Event",
      featured: false,
      metricBadge: "Kotlin + Micronaut + Docker",
      summary:
        "Containerized REST microservice fork implementing typed HTTP arithmetic endpoints with Gradle and CI verification.",
      highlights: [
        "REST API contract endpoints (`/greeting`, `/add`, `/subtract`) using Kotlin and Micronaut.",
        "Packaged with Dockerfile and Docker Compose for reproducible testing.",
      ],
      tech: ["Kotlin", "Micronaut", "Docker", "Gradle", "REST API"],
      githubUrl: "https://github.com/rohitl30/nano-demo-calculator-app",
    },
  ],

  skills: [
    {
      group: "AI, RAG, Multimodal & Safety",
      items: ["Python", "LangGraph", "LangChain", "RAG", "BM25", "Multi-Agent Systems", "AI Safety", "Red-Teaming", "LoRA / QLoRA", "VLM", "Drex AI", "Nace NDI"],
    },
    {
      group: "ML, RecSys, Graphs & Physical AI",
      items: ["PyTorch", "FAISS", "LightGBM", "RecSys", "Graph Neural Networks", "GraphSAGE", "Physical AI", "Robotics", "VLA", "SmolVLA", "GR00T", "OpenVLA", "NVIDIA Cosmos"],
    },
    {
      group: "ML Systems & Infrastructure",
      items: ["vLLM", "Quantization", "GPU", "TPU", "ROCm", "Evaluation", "Docker", "FastAPI"],
    },
    {
      group: "Data Engineering, SQL & BI",
      items: ["SQL", "MySQL", "T-SQL", "SQL Server", "Databricks", "PySpark", "Delta Lake", "ETL", "Data Modeling", "Pandas", "SciPy", "Plotly", "Streamlit"],
    },
  ],

  education: [
    {
      degree: "Master of Science, Applied Data Intelligence",
      institution: "San José State University · San Jose, CA",
      period: "Expected May 2028",
      details:
        "Relevant Coursework: Database Systems (DATA 201), Data Visualization & EDA (DATA 230), Data Mining & Data Warehousing, Applied Statistics, Foundations of Data Science, Cloud Computing.",
    },
    {
      degree: "Master of Science, Computer Science",
      institution: "Fergusson College · Pune, India",
      period: "Completed Apr 2024",
      details:
        "Relevant Coursework: Data Structures & Algorithms, Operating Systems, Object-Oriented Programming, Cyber Security, Data Analytics.",
    },
    {
      degree: "Bachelor of Science, Computer Science",
      institution: "University of Pune · Pune, India",
      period: "Completed Apr 2019",
      details:
        "Foundation in computer science, databases, algorithms, and software engineering.",
    },
  ],

  experience: [
    {
      role: "Software and Data Science Intern",
      company: "PearlRain Digital",
      period: "Feb 2024 – Dec 2024",
      bullets: [
        "Increased new client acquisition by 15% and user engagement by 25% within six months by designing, deploying, and evaluating a Python predictive recommendation system matching product features to hospital needs.",
        "Reduced prospect analysis time by 40% by building an LLM-powered conversational analytics tool for querying hospital profiles, competitor benchmarks, and market opportunities in natural language.",
        "Built an end-to-end ETL pipeline unifying 200+ data sources for targeted prospecting, and created interactive marketing dashboards that improved campaign click-through rates by 30%.",
        "Led a team of 6 interns across Flask, MongoDB, and REST API modules to deliver 200+ hospital portals and microsites with 100% on-time delivery.",
      ],
    },
    {
      role: "Hackathon Builder — Drexathon (Nace AI × Adobe EDU)",
      company: "Swarm Intelligence Track",
      period: "Nov 2026",
      bullets: [
        "Architected ClauseWar, a sub-second 4-agent procurement swarm cutting negotiation latency by 3.1× (308.8 ms per decision).",
        "Combined unstructured PDF constraint extraction (NDI) with calibrated decision forward passes and a live Streamlit war room.",
      ],
    },
  ],
};

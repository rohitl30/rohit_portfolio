/**
 * ============================================================================
 *  ROHIT LUNIYA — PORTFOLIO CONFIGURATION (EASY EDIT FILE)
 * ============================================================================
 *  Edit anything in this file and refresh index.html to update your entire
 *  portfolio! No build step or coding setup required.
 *
 *  Tips:
 *  - Replace placeholder values marked with "EDIT:" with your own details.
 *  - Add your resume PDF into the `assets/` folder (e.g. `assets/resume.pdf`)
 *    and set `resumeUrl: "assets/resume.pdf"`.
 *  - Add/reorder projects in the `projects` array below.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Rohit Luniya",
    initials: "RL",
    headline: "Building scalable data pipelines, calibrated AI agents & analytical systems.",
    roleTagline: "Data Engineering · AI Systems · Analytics",
    availabilityBadge: "Seeking Summer 2027 Internship",
    availabilityDetail: "Available May – August 2027 · Data Engineering, AI/ML & Analytics Internships",
    bio: "Graduate data & software builder focused on turning messy real-world datasets and unstructured documents into reliable warehouses, sub-second multi-agent workflows, and interactive decision dashboards.",
    photo: "assets/profile.jpg",

    // EDIT: Replace with your real email, phone (optional), location, and resume link
    email: "rohit.luniya@example.com",
    location: "United States · Open to Relocation",
    resumeUrl: "#contact", // EDIT: e.g., "assets/Rohit_Luniya_Resume.pdf"

    links: {
      github: "https://github.com/rohitl30",
      linkedin: "https://www.linkedin.com/in/rohit-luniya/",
    },
  },

  // Top highlight counters (animated on scroll)
  metrics: [
    {
      value: 1.32,
      suffix: "M+",
      decimals: 2,
      label: "Telemetry Samples Modeled",
      sublabel: "Tesla Autopilot MySQL + Flask BI",
    },
    {
      value: 308.8,
      suffix: "ms",
      decimals: 1,
      label: "Avg Agent Decision Latency",
      sublabel: "ClauseWar Multi-Agent Swarm",
    },
    {
      value: 11,
      suffix: "",
      decimals: 0,
      label: "GitHub Repositories",
      sublabel: "AI, Data Engineering & Web",
    },
    {
      textValue: "Summer '27",
      label: "Target Internship",
      sublabel: "Data · AI/ML · Software",
    },
  ],

  // All 11 repositories from https://github.com/rohitl30
  projects: [
    {
      id: "clausewar-drex",
      title: "ClauseWar — Multi-Agent Procurement Swarm",
      repoName: "clausewar-drex",
      category: "AI & Agents",
      year: "2026",
      kind: "Original · Hackathon",
      featured: true,
      metricBadge: "308.8ms Latency · 3.1× Speedup",
      summary:
        "Sub-second multi-agent procurement negotiation arena built for Drexathon (Nace AI × Adobe EDU). Decouples document perception from calibrated tactical decision-making across 4 autonomous agents.",
      highlights: [
        "Ingests unstructured RFP & vendor proposal PDFs via Nace Document Intelligence (NDI) to extract grounded SLA, payment, and delivery constraints.",
        "Executes parallel forward-pass decisions using Drex system_one primitives (Choice, Noul, Score) across 1 Enterprise Buyer and 3 Vendor agents.",
        "Measured benchmark: 11 calibrated decisions in 3.4s total swarm runtime (308.8ms avg/decision), achieving a 3.1× speedup over frontier LLM chains.",
        "Built an interactive Streamlit war-room dashboard with live NDI parsing expanders, latency telemetry, and round-by-round audit logs.",
      ],
      tech: ["Python", "Drex AI", "Nace NDI", "Streamlit", "Multi-Agent Systems"],
      githubUrl: "https://github.com/rohitl30/clausewar-drex",
    },
    {
      id: "eda-agent",
      title: "EDA Agent — 6-Act Automated Analysis Engine",
      repoName: "EDA-agent",
      category: "AI & Agents",
      year: "2026",
      kind: "Original · DATA 230",
      featured: true,
      metricBadge: "6-Act Pipeline · PDF / CSV / Excel",
      summary:
        "CLI-driven exploratory data analysis agent that turns raw PDFs, CSVs, or Excel workbooks into model-ready cleaned datasets, statistical test suites, PNG charts, and an actionable preprocessing Decision Table.",
      highlights: [
        "Automates Act 1–6 EDA: disguised missing-value standardization, feature derivation, normality/skewness checks, and target-aware univariate/bivariate profiling.",
        "Runs Welch t-tests, ANOVA, chi-square, Cramér's V, Pearson/Spearman correlations, confounder checks, and target-leakage detection.",
        "Exports report.md, machine-readable profiles.json, cleaned CSV tables, and publication-ready visualization charts.",
        "Works offline with zero API key, with optional --llm Anthropic Claude integration for narrative synthesis.",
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
      featured: true,
      metricBadge: "1.32M+ Samples · 15 MySQL Tables",
      summary:
        "End-to-end relational data modeling, advanced SQL analytics, and interactive Flask + Plotly dashboard ('DriveLab') built on the U.S. DOE LiveWire Tesla Model 3 Autopilot dataset.",
      highlights: [
        "Designed a normalized 15-table MySQL schema covering 60 drives, 1,315,753 telemetry samples, 2.99M radar observations, 3.71M LiDAR observations, and 142 signals.",
        "Authored advanced SQL portfolios using CTEs, recursive CTEs, window functions (LAG, ROW_NUMBER), correlated subqueries, views, and indexing experiments.",
        "Built the DriveLab Flask + Plotly dashboard powering 8 live SQL-backed visualizations across Lane & Autosteer, Battery & Torque, Radar & LiDAR, and Motion & ACC.",
      ],
      tech: ["MySQL", "Advanced SQL", "Python", "Flask", "Plotly", "JavaScript"],
      githubUrl: "https://github.com/rohitl30/Tesla-Model-3-Autopilot-On-road-Data",
    },
    {
      id: "databricks-lakehouse",
      title: "Databricks Medallion Data Lakehouse",
      repoName: "databricks_bootcamp_26",
      category: "Data Engineering",
      year: "2026",
      kind: "Original",
      featured: true,
      metricBadge: "Bronze → Silver → Gold",
      summary:
        "Scalable cloud Data Lakehouse implementing Bronze, Silver, and Gold Medallion Architecture layers using Databricks, PySpark, Spark SQL, and Delta Lake.",
      highlights: [
        "Bronze Layer: raw dataset ingestion with schema handling and immutable source preservation.",
        "Silver Layer: PySpark data cleansing, standardization, type casting, and automated data quality validation.",
        "Gold Layer: business-ready aggregated Delta tables optimized for BI reporting and analytical queries.",
      ],
      tech: ["Databricks", "PySpark", "Spark SQL", "Delta Lake", "Jupyter"],
      githubUrl: "https://github.com/rohitl30/databricks_bootcamp_26",
    },
    {
      id: "sql-data-warehouse",
      title: "SQL Server Enterprise Data Warehouse & BI",
      repoName: "sql-data-warehouse-project",
      category: "Data Engineering",
      year: "2026",
      kind: "Original",
      featured: true,
      metricBadge: "ERP + CRM · T-SQL ETL",
      summary:
        "Modern T-SQL Data Warehouse consolidating ERP and CRM source systems into an analytics-ready dimensional model with documented ETL pipelines and BI reporting.",
      highlights: [
        "Ingests and reconciles raw CSV feeds from separate ERP and CRM enterprise systems into SQL Server.",
        "Implements Bronze, Silver, and Gold SQL transformation scripts with data quality test suites.",
        "Delivers analytical reporting queries covering customer behavior, product performance, and sales trends.",
      ],
      tech: ["T-SQL", "SQL Server", "ETL", "Data Modeling", "BI Analytics"],
      githubUrl: "https://github.com/rohitl30/sql-data-warehouse-project",
    },
    {
      id: "customer-churn",
      title: "Telecom Customer Churn Analysis",
      repoName: "Customer-Churn-analysis",
      category: "Analytics & BI",
      year: "2026",
      kind: "Original",
      featured: true,
      metricBadge: "26.54% Churn Drivers Uncovered",
      summary:
        "Comprehensive exploratory data analysis in Python uncovering demographic, service, contract, and payment drivers behind telecom customer attrition.",
      highlights: [
        "Cleaned and transformed raw telecom customer data, resolving missing values and encoding categorical features.",
        "Quantified churn segmentation (26.54% churned vs. 73.46% retained) across tenure, contract terms, and payment methods.",
        "Identified high-impact retention levers including long-term contracts and OnlineSecurity / TechSupport add-ons via Seaborn & Matplotlib subplots.",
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
        "Built Flask REST endpoints for paginated product retrieval, base64 image rendering, and user authentication.",
        "Integrated MongoDB collections (products, users) with Python scraping utilities and Excel product imports.",
      ],
      tech: ["Python", "Flask", "MongoDB", "BeautifulSoup", "HTML/CSS"],
      githubUrl: "https://github.com/rohitl30/Pricemonitoring",
    },
    {
      id: "claudewar-drex",
      title: "Dual-Brain Agent Guardrail (Intern × Drex)",
      repoName: "claudewar-drex",
      category: "AI & Agents",
      year: "2026",
      kind: "Fork · Integration",
      featured: false,
      metricBadge: "System 1 + System 2 Loop Guard",
      summary:
        "Experimental dual-brain AI agent pairing a slower System 2 reasoning model with a fast System 1 Drex decision watcher to catch loops, risky tool calls, and context overflow.",
      highlights: [
        "Monitors every agent turn with a fast decision model to nudge stuck reasoning loops and block unsafe commands.",
        "Integrates ClauseWar swarm engine and NDI parser modules alongside the Intern dual-brain runtime.",
      ],
      tech: ["Python", "Agent Guardrails", "Drex Decisions", "NDI"],
      githubUrl: "https://github.com/rohitl30/claudewar-drex",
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
        "Full-featured healthcare diagnostics web portal built with React 18, Redux Toolkit, React Query, GraphQL, React Hook Form, and payment workflows.",
      highlights: [
        "State management and server caching powered by Redux Toolkit and React Query alongside GraphQL queries.",
        "Implemented validated booking/checkout forms with React Hook Form, Bootstrap, and Razorpay integration.",
      ],
      tech: ["React", "Redux Toolkit", "GraphQL", "React Query", "Bootstrap"],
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
        "Containerized REST microservice built for the Sahaj NaN(O) engineering event implementing typed HTTP arithmetic endpoints with automated CI verification.",
      highlights: [
        "Built REST API contract endpoints (/greeting, /add, /subtract) using Kotlin and Micronaut with Gradle.",
        "Packaged with Dockerfile and Docker Compose for reproducible testing and CI workflow validation.",
      ],
      tech: ["Kotlin", "Micronaut", "Docker", "Gradle", "REST API"],
      githubUrl: "https://github.com/rohitl30/nano-demo-calculator-app",
    },
  ],

  // Interactive Skills Matrix (clicking a skill filters matching projects!)
  skills: [
    {
      group: "Data Engineering & Warehousing",
      items: ["SQL", "MySQL", "T-SQL", "Databricks", "PySpark", "Delta Lake", "ETL", "Data Modeling"],
    },
    {
      group: "AI Systems & Agents",
      items: ["Python", "Multi-Agent Systems", "Anthropic API", "Drex AI", "Nace NDI", "Agent Guardrails"],
    },
    {
      group: "Analytics, Stats & BI",
      items: ["Pandas", "SciPy", "Plotly", "Seaborn", "Matplotlib", "Streamlit", "BI Analytics"],
    },
    {
      group: "Backend & Web Engineering",
      items: ["Flask", "MongoDB", "React 18", "JavaScript", "GraphQL", "Docker", "Kotlin"],
    },
  ],

  // EDIT: Fill in your exact University, Degree, GPA, and Coursework from your LinkedIn/Resume
  education: [
    {
      degree: "Master of Science in Data Analytics / Data Science", // EDIT: Exact degree name
      institution: "Your University (Edit in data.js)", // EDIT: e.g., San José State University
      period: "Expected May 2027 · Seeking Summer 2027 Internship",
      details:
        "Relevant Coursework: DATA 201 (Database Technologies & SQL Systems), DATA 230 (Data Visualization & Exploratory Data Analysis).",
    },
    {
      degree: "Bachelor's Degree in Computer Science / Engineering", // EDIT: Exact undergrad degree or remove
      institution: "Your Undergraduate University (Edit in data.js)", // EDIT: Your undergrad college
      period: "2020 – 2024", // EDIT: Your dates
      details: "Foundation in data structures, databases, web engineering, and software design.",
    },
  ],

  // EDIT: Add your internships, part-time roles, or research assistantships from LinkedIn
  experience: [
    {
      role: "Software / Frontend Developer (Edit in data.js)", // EDIT: Your past role or internship
      company: "Company or Organization Name", // EDIT: Company name
      period: "2024", // EDIT: Dates
      bullets: [
        "Built responsive React 18 web interfaces and API-driven healthcare/e-commerce workflows (see Neuberg & Anand repositories).",
        "Replace or expand these bullet points inside data.js with your exact resume achievements and metrics.",
      ],
    },
    {
      role: "Hackathon Builder — Drexathon (Nace AI × Adobe EDU)",
      company: "Swarm Intelligence Track",
      period: "Nov 2026",
      bullets: [
        "Architected ClauseWar, a sub-second 4-agent procurement swarm cutting negotiation latency by 3.1× (308.8ms per decision).",
        "Combined unstructured PDF constraint extraction (NDI) with calibrated decision forward passes and a live Streamlit war room.",
      ],
    },
  ],
};

// Project catalogue, taken from the résumé. `art` picks a bundled flora SVG and
// `tint` its glow. Add screenshots by giving a project an `images: [{src, alt}]`
// array — ProjectDetail renders a "Screens" gallery only when that exists.

export const projectTags = ["All", "RAG", "Agentic AI", "ML", "Graph ML"];

export const projects = [
  {
    slug: "trustchain-ai",
    name: "TrustChain AI",
    tagline: "A loan decision engine that audits its own decisions.",
    year: "2026",
    tags: ["ML"],
    art: "lily",
    tint: "rgba(255,143,208,0.24)",
    role: "Solo — decision engine, audit ledger, API, dashboard",
    stack: ["Python", "FastAPI", "Scikit-learn", "SQLite", "React", "Gemini", "Vercel", "Render"],
    links: {
      github: "https://github.com/Ashish-Minj1290/TrustChainAI",
      live: "https://trust-chain-ai-black.vercel.app",
    },
    summary:
      "Decides APPROVE, REJECT or REFER on a loan application and attaches a tamper-evident receipt to every decision: evidence used, reasoning path, uncertainty, conflicts, policy constraints and the eventual outcome.",
    problem:
      "A credit decision is only defensible if you can show what it was based on, which sources disagreed and how sure the model really was. And when an outcome proves it wrong, the system should know whether the evidence or the model was at fault. TrustChain AI treats every decision as something an auditor will one day re-open.",
    approach:
      "Every reported fact becomes an evidence item with source, provenance and a trust score. Values are resolved by trust-weighted rules, conflicts are flagged by severity, and missing information lowers completeness. A logistic-regression model (or an LLM, with safety rules always running first) decides, and confidence is model certainty × completeness × conflicts × source trust, calibrated against real accuracy. Each JSON trace is appended to a SHA-256 hash-chained ledger in SQLite. When a loan repays or defaults, the engine attributes the error to bad evidence or the model, updates Beta(α,β) trust for each source field, and retrains.",
    highlights: [
      "Seven-stage, machine-readable audit trail per decision, from evidence to post-decision outcome",
      "Evidence graph with per-source trust and cross-source conflict detection; critical conflicts force REFER",
      "Calibrated confidence: model certainty × completeness × conflict factor × source trust",
      "SHA-256 hash-chained ledger: edit one past record and verification fails at that entry",
      "Learns from outcomes: error attribution (evidence vs model), per-source trust updates and retraining",
      "CSV and Excel import, including the Kaggle Home Credit format",
    ],
    metrics: [
      { k: "Decisions", v: "Approve / Reject / Refer" },
      { k: "Ledger", v: "SHA-256 hash chain" },
      { k: "Trust", v: "Beta(α,β) per source" },
    ],
  },
  {
    slug: "supplygraph-intelligence",
    name: "SupplyGraph Intelligence",
    tagline: "One supplier fails. Who runs out next, and when?",
    year: "2026",
    tags: ["ML", "Graph ML"],
    art: "firefly",
    tint: "rgba(92,225,230,0.26)",
    role: "Solo — data simulator, GNN models, API, dashboard",
    stack: ["Python", "PyTorch Geometric", "HGT", "GRU", "NetworkX", "XGBoost", "FastAPI", "React", "Docker"],
    links: {
      github: "https://github.com/Ashish-Minj1290/supplyChainGraph",
      live: "https://supply-chain-graph-plum.vercel.app",
    },
    summary:
      "Models a five-tier supply chain as a heterogeneous graph that changes week by week, and uses a temporal Graph Neural Network to forecast which suppliers will be disrupted next, who gets hurt and what to do about it.",
    problem:
      "Supply planners need to know three things before a disruption spreads: who might fail, who is exposed if they do, and which mitigation actually helps. Flat tabular models miss the network structure that carries the damage downstream.",
    approach:
      "A synthetic 520-company network (supplier → factory → warehouse → distributor → customer, plus alternative suppliers) is built as 52 weekly PyG HeteroData snapshots. A Heterogeneous Graph Transformer with a GRU over past weeks ranks every supplier's disruption risk at 1, 2 and 3-week horizons. NetworkX analytics trace downstream reach and demand exposure, and a day-by-day simulator compares normal, disrupted and mitigated scenarios. Evaluation is leakage-proof (chronological split with purge gaps) and compared fairly against Logistic Regression, XGBoost and temporal variants across three seeds.",
    highlights: [
      "Temporal HGT + GRU on heterogeneous graphs: 5 node types, 9 edge types, three forecast horizons at once",
      "Leakage-proof evaluation, with a test that corrupts every test week and checks trained weights stay bit-identical",
      "Fair benchmark against Logistic Regression, XGBoost and 6 temporal variants, 3 seeds each",
      "Scenario simulator ranks alternative suppliers for mitigation",
      "Live React dashboard on Vercel backed by a Dockerised FastAPI model on Render; 98 Python + 9 frontend tests",
    ],
    metrics: [
      { k: "Network", v: "520 companies, 5 tiers" },
      { k: "Model", v: "HGT + GRU" },
      { k: "Horizons", v: "1–3 weeks" },
    ],
  },
  {
    slug: "legal-advisor-rag",
    name: "Legal Advisor RAG",
    tagline: "Ask questions across large PDF corpora and get evidence-grounded answers.",
    year: "2026",
    tags: ["RAG", "Agentic AI"],
    art: "fern",
    tint: "rgba(92,225,230,0.26)",
    role: "Solo — pipeline, reasoning graph, UI",
    stack: ["Python", "LangGraph", "Gemini", "Streamlit", "TF-IDF", "OCR", "Tavily"],
    links: { github: "", live: "https://jkemrwpqirlv9dapxzqgjx.streamlit.app/" },
    summary:
      "A RAG pipeline that reads scanned legal PDFs with OCR, retrieves with TF-IDF and reasons through a LangGraph state machine — built for the kind of document review regulators and compliance teams do.",
    problem:
      "Legal and regulatory material arrives as large, often scanned PDF collections that are slow to read and hard to cross-check. This project explores how retrieval plus structured reasoning can extract and cross-validate information across them — work that maps to regulatory document review, compliance monitoring and model-risk documentation.",
    approach:
      "Pages are run through Tesseract OCR and indexed with TF-IDF so relevant passages can be retrieved from big corpora. A LangGraph state machine drives multi-step reasoning, which makes each answer easier to trace and audit, and Tavily web search adds a second, layered source of evidence. Gemini generates the answers and the whole thing is wrapped in a Streamlit interface.",
    highlights: [
      "RAG pipeline with Tesseract OCR and TF-IDF indexing to extract and cross-validate information across large PDF corpora",
      "LangGraph state machine for multi-step reasoning — improves explainability and auditability of the AI's outputs",
      "Tavily web search integrated for layered, evidence-grounded answers aligned with regulatory standards",
      "Deployed as a live Streamlit app",
    ],
    metrics: [
      { k: "Ingest", v: "OCR (Tesseract)" },
      { k: "Retrieval", v: "TF-IDF" },
      { k: "Reasoning", v: "LangGraph" },
    ],
  },
  {
    slug: "oraeon",
    name: "ORAEON",
    tagline: "A multi-agent system that researches, writes and critiques its own briefs.",
    year: "2026",
    tags: ["Agentic AI"],
    art: "bloom",
    tint: "rgba(154,124,255,0.26)",
    role: "Solo — agent design, review pipeline, UI",
    stack: ["Python", "LangChain", "Streamlit", "LLMs"],
    links: { github: "", live: "https://multiagentsystem-ippyvdh9y9vbur8zkquxbu.streamlit.app/" },
    summary:
      "Four cooperating agents — Search, Reader, Writer and Critic — gather, validate and synthesise structured research briefs, then check their own work before anything reaches you.",
    problem:
      "Turning a broad research question into a reliable, well-structured brief takes several distinct skills: finding sources, reading them, writing and independently checking the result. ORAEON splits those jobs across agents, mirroring the independent oversight and gap assessment used in model risk management.",
    approach:
      "An autonomous multi-agent system built with LangChain: a Search agent collects material, a Reader agent digests it, a Writer agent drafts the brief and a Critic agent reviews it. An automated quality-review and consistency-verification pipeline produces audit-ready outputs, and a Streamlit interface presents the results to non-technical business partners and senior leadership.",
    highlights: [
      "Autonomous multi-agent architecture: Search, Reader, Writer and Critic agents",
      "Automated quality-review and consistency-verification pipeline producing audit-ready outputs",
      "Mirrors independent model oversight and gap assessment workflows in model risk management",
      "Streamlit interface that communicates complex analytical results to non-technical audiences",
    ],
    metrics: [
      { k: "Agents", v: "4" },
      { k: "Framework", v: "LangChain" },
      { k: "Output", v: "Audit-ready briefs" },
    ],
  },
  {
    slug: "heart-stroke-prediction",
    name: "Heart Stroke Prediction",
    tagline: "A validated risk model with a UI anyone can read.",
    year: "2025",
    tags: ["ML"],
    art: "mushroom",
    tint: "rgba(255,196,107,0.24)",
    role: "Solo — modelling, validation, UI",
    stack: ["Python", "Streamlit", "Scikit-learn", "Pandas", "Joblib"],
    links: { github: "", live: "https://ashish-minj1290-ml-project2025a1-app-bsjm38.streamlit.app/" },
    summary:
      "An end-to-end Logistic Regression model for binary stroke-risk classification — from feature engineering to cross-validation — with an interactive decision-support interface.",
    problem:
      "A prediction is only useful if it is statistically sound and understandable to the person acting on it. The goal was to build a supervised model properly — and to translate its output into clear, interpretable risk assessments for non-technical stakeholders.",
    approach:
      "Feature engineering and data scaling feed a Logistic Regression model built with Scikit-learn and Pandas. I validated it with cross-validation and model evaluation, checked the conceptual soundness and statistical accuracy of the binary risk classifications, and serialised the trained artifacts with Joblib for the Streamlit app.",
    highlights: [
      "End-to-end validated Logistic Regression: feature engineering, scaling, cross-validation, evaluation and artifact serialisation",
      "Evaluated conceptual soundness and statistical accuracy of binary risk classifications",
      "Interactive decision-support UI that turns model outputs into clear risk assessments",
      "Hands-on supervised ML development and validation experience",
    ],
    metrics: [
      { k: "Model", v: "Logistic Regression" },
      { k: "Validation", v: "Cross-validation" },
      { k: "Serving", v: "Joblib + Streamlit" },
    ],
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug) || null;
}
export function adjacentProjects(slug) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? projects[i - 1] : projects[projects.length - 1],
    next: i < projects.length - 1 ? projects[i + 1] : projects[0],
  };
}

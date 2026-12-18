// Structured résumé content — mirrors resume_off2.pdf. The /resume page renders this
// and is styled for print (@media print in styles/pages.css). The download button
// serves the real PDF from /public/resume.pdf.

export const resume = {
  summary:
    "B.Tech student in Engineering and Computational Mechanics at MNNIT Allahabad (2023–2027), focused on machine learning, agentic AI and model validation. I've built RAG, multi-agent and predictive-modelling projects, each deployed as a live Streamlit app.",
  education: [
    {
      when: "2023 — 2027",
      role: "B.Tech, Engineering and Computational Mechanics",
      org: "Motilal Nehru National Institute of Technology Allahabad · Prayagraj, Uttar Pradesh",
    },
    {
      when: "2022",
      role: "Higher Secondary Education — ICSE Board",
      org: "Christ The King Inter College, Tundla · Firozabad, Uttar Pradesh",
    },
    {
      when: "2020",
      role: "Secondary Education — ICSE Board",
      org: "Christ The King Inter College, Tundla · Firozabad, Uttar Pradesh",
    },
  ],
  coursework: [
    "Machine Learning & AI",
    "Statistical Modeling",
    "Model Validation",
    "Predictive Modeling",
    "Supervised & Unsupervised Learning",
    "Deep Learning",
    "Agentic AI & LLMs",
    "Business Analytics",
    "LangChain & LangGraph",
    "Data Analysis",
    "DBMS",
    "OOPS Concepts",
  ],
  // Projects are pulled from src/data/projects.js so the two never drift apart.
  skillGroups: [
    { label: "Languages", value: "Python, SQL" },
    {
      label: "AI & Machine Learning",
      value:
        "Scikit-learn, LangChain, LangGraph, Supervised/Unsupervised Learning, Logistic Regression, Decision Trees, Random Forest, TF-IDF, Deep Learning, Agentic AI, n8n",
    },
    { label: "Analytics & BI", value: "Microsoft Excel, Power BI, Pandas, Joblib, Streamlit" },
    { label: "Developer Tools", value: "VS Code, Git, GitHub, Linux" },
    { label: "Databases & Core CS", value: "Database Management System (DBMS), OOPS Concepts" },
    {
      label: "Consulting Skills",
      value:
        "Research Synthesis, Structured Thinking, Quantitative Analysis, Report Writing, Business Communication, Cross-functional Collaboration",
    },
    {
      label: "Areas of Interest",
      value:
        "Model Risk Management, AI/ML Model Validation, Management Consulting, Business Analytics, AI Strategy, Data-Driven Decision Support",
    },
  ],
};

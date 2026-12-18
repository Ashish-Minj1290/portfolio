// ── Edit this file to change what the site says about you ──────────────────
// Everything the site renders about "you" comes from here (plus projects.js,
// skills.js and resume.js). Content is taken from your résumé (resume_off2.pdf).

export const profile = {
  name: "Ashish Minj",
  initials: "AM",
  role: "AI & ML Developer",
  tagline: "B.Tech · MNNIT Allahabad",
  location: "Firozabad, Uttar Pradesh, India",
  email: "aasishtoppo1290@gmail.com",
  phone: "+91-7668301394", // shown on the Résumé page only
  // Contact form → Gmail via Web3Forms. Set VITE_WEB3FORMS_KEY in .env (and in Vercel's env vars for production).
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY,  availability: "Open to AI/ML & analytics opportunities",
  resumeUrl: "/resume.pdf",
  heroHeadline: ["I build ", "AI systems", " you can trust, audit and explain."],
  heroSub:
    "Final-year B.Tech student at MNNIT Allahabad. I build RAG pipelines, multi-agent systems and validated ML models — and turn their output into something non-technical people can act on.",
  heroMeta: [
    { label: "Focus", value: "Agentic AI & model validation" },
    { label: "Batch", value: "2027" },
    { label: "Shipped", value: "3 live apps" },
  ],
  socials: [
    { id: "github", label: "GitHub", handle: "@Ashish-Minj1290", url: "https://github.com/Ashish-Minj1290" },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "@Ashish-Minj",
      url: "https://www.linkedin.com/in/ashish-minj-b1538b297/",
    },
    {
      id: "mail",
      label: "Email",
      handle: "aasishtoppo1290@gmail.com",
      // Opens Gmail's compose window in the browser, pre-addressed to me
      url: "https://mail.google.com/mail/?view=cm&fs=1&to=aasishtoppo1290@gmail.com",
    },
  ],
  certifications: [
    { name: "SQL", url: "https://www.hackerrank.com/certificates/523b6a120524" },
    { name: "Python", url: "https://www.hackerrank.com/certificates/52149be1dffe" },
  ],
  about: {
    lede: "I care about the gap between a model that works and a model you can defend — validation, explainability, and communicating results clearly to the people who rely on them.",
    paragraphs: [
      "I'm a B.Tech student in Engineering and Computational Mechanics at Motilal Nehru National Institute of Technology Allahabad (2023–2027). The degree is quantitative by nature, and I've pointed that toward machine learning and applied AI.",
      "My projects sit in four areas: auditable decision systems (TrustChain AI) and graph neural networks for supply-chain risk (SupplyGraph Intelligence), retrieval-augmented generation for document-heavy work (Legal Advisor RAG), autonomous multi-agent research workflows (ORAEON), and classical supervised ML with proper validation (Heart Stroke Prediction). Each one ships as a live app so non-technical users can actually use it.",
      "Beyond the code, I enjoy structuring messy problems, synthesising research and writing it up clearly — skills I want to use in model risk management, AI/ML model validation, business analytics and AI strategy.",
    ],
    facts: [
      { k: "Degree", v: "B.Tech, Engg. & Comp. Mechanics" },
      { k: "Institute", v: "MNNIT Allahabad" },
      { k: "Batch", v: "2023 – 2027" },
      { k: "Languages", v: "Python, SQL" },
      { k: "Tooling", v: "VS Code · Git · Linux" },
      { k: "Based in", v: "Firozabad, UP" },
    ],
  },
  // newest first
  timeline: [
    {
      when: "2026",
      what: "Shipped Legal Advisor RAG and ORAEON",
      where: "Personal projects",
      note: "A RAG pipeline for large PDF corpora and a four-agent research system, both deployed as live Streamlit apps.",
    },
    {
      when: "2025",
      what: "Built and validated a stroke-risk model",
      where: "Heart Stroke Prediction",
      note: "End-to-end Logistic Regression: feature engineering, scaling, cross-validation, evaluation and a decision-support UI.",
    },
    {
      when: "2023 — 2027",
      what: "B.Tech, Engineering and Computational Mechanics",
      where: "MNNIT Allahabad",
      note: "Prayagraj, Uttar Pradesh. Coursework spans ML & AI, statistical modelling, DBMS and OOP concepts.",
    },
    {
      when: "2022",
      what: "Higher Secondary Education (ICSE)",
      where: "Christ The King Inter College, Tundla",
      note: "",
    },
    {
      when: "2020",
      what: "Secondary Education (ICSE)",
      where: "Christ The King Inter College, Tundla",
      note: "",
    },
  ],
};

// nav order + labels, used by Navbar, MobileMenu and Footer
export const routes = [
  { to: "/", label: "Home", n: "00" },
  { to: "/about", label: "About", n: "01" },
  { to: "/projects", label: "Projects", n: "02" },
  { to: "/skills", label: "Skills", n: "03" },
  { to: "/resume", label: "Résumé", n: "04" },
  { to: "/contact", label: "Contact", n: "05" },
];

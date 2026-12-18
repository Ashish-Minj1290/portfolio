<div align="center">

<img src="assets/logo/mark.svg" alt="Bioluminescent leaf logo" width="72" />

# Ashish Minj — Portfolio

**AI & ML Developer · B.Tech, MNNIT Allahabad**

*I build AI systems you can trust, audit and explain.*

<a href="https://portfolio-chi-pied-0dfgr4u8md.vercel.app"><img alt="Visit the live portfolio" src="https://img.shields.io/badge/Live%20Portfolio-Visit%20site-5ce1e6?style=for-the-badge&logo=vercel&logoColor=white&labelColor=0a0f1a" /></a>

<img alt="React 18" src="https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=white&labelColor=121a29" />
<img alt="Vite 5" src="https://img.shields.io/badge/Vite-5-9a7cff?style=flat-square&logo=vite&logoColor=white&labelColor=121a29" />
<img alt="Framer Motion" src="https://img.shields.io/badge/Framer%20Motion-11-ff8fd0?style=flat-square&logo=framer&logoColor=white&labelColor=121a29" />
<img alt="Deployed on Vercel" src="https://img.shields.io/badge/Deployed%20on-Vercel-eaf6ff?style=flat-square&logo=vercel&logoColor=white&labelColor=121a29" />

**[🌐 Live site](https://portfolio-chi-pied-0dfgr4u8md.vercel.app)** ·
**[📂 Projects](https://portfolio-chi-pied-0dfgr4u8md.vercel.app/projects)** ·
**[📄 Résumé](https://portfolio-chi-pied-0dfgr4u8md.vercel.app/resume)** ·
**[✉️ Contact](https://portfolio-chi-pied-0dfgr4u8md.vercel.app/contact)**

<br />

<a href="https://portfolio-chi-pied-0dfgr4u8md.vercel.app">
  <img src="docs/media/home.jpg" alt="Home page of the portfolio: a dark bioluminescent garden with the headline 'I build AI systems you can trust, audit and explain.'" width="100%" />
</a>

</div>

---

## ✨ About

A personal portfolio designed as a **bioluminescent night garden** — a dark canopy that lights up as you
move through it. It showcases my work in applied AI and machine learning: retrieval-augmented generation,
multi-agent systems, graph neural networks and validated, explainable ML.

Every page is hand-built: the flora are inline SVG, the drifting spores are a hand-written canvas particle
system, and every animation has a reduced-motion fallback.

## 🚀 Featured projects

| Project | What it does | Links |
|---|---|---|
| **TrustChain AI** | A loan decision engine that audits its own decisions, with a SHA-256 hash-chained ledger and trust that learns from outcomes | [Live](https://trust-chain-ai-black.vercel.app) · [Code](https://github.com/Ashish-Minj1290/TrustChainAI) |
| **SupplyGraph Intelligence** | Temporal heterogeneous GNN (HGT + GRU) that forecasts supplier disruptions 1–3 weeks ahead | [Live](https://supply-chain-graph-plum.vercel.app) · [Code](https://github.com/Ashish-Minj1290/supplyChainGraph) |
| **Legal Advisor RAG** | OCR + TF-IDF retrieval with LangGraph reasoning for evidence-grounded answers over legal PDFs | [Live](https://jkemrwpqirlv9dapxzqgjx.streamlit.app/) |
| **ORAEON** | Four cooperating agents (Search, Reader, Writer, Critic) that research and critique their own briefs | [Live](https://multiagentsystem-ippyvdh9y9vbur8zkquxbu.streamlit.app/) |
| **Heart Stroke Prediction** | Cross-validated logistic-regression risk model with a decision-support UI | [Live](https://ashish-minj1290-ml-project2025a1-app-bsjm38.streamlit.app/) |

Full case studies — problem, approach, highlights and stack — are on the
[Projects page](https://portfolio-chi-pied-0dfgr4u8md.vercel.app/projects).

## 🌿 Features

- **Seven routed pages** — Home, About, Projects (filterable), Project case studies, Skills, Résumé and Contact, plus a custom 404
- **Contact form that reaches my inbox** — validated form delivered via [Web3Forms](https://web3forms.com), with a Gmail fallback
- **Print-ready résumé** — `Ctrl/Cmd + P` on the Résumé page produces a clean PDF
- **Motion with restraint** — parallax flora, a cursor light source and page transitions, all disabled under `prefers-reduced-motion`
- **Fast** — every route is lazy-loaded, vendor code is split into long-cached chunks, and all imagery is inline SVG
- **Accessible** — skip link, visible focus rings, focus-trapped mobile menu, labelled form errors and focus moved to `<main>` on navigation

## 🛠️ Tech stack

| Area | Tools |
|---|---|
| Framework | React 18, React Router 6 |
| Build | Vite 5 |
| Animation | Framer Motion, hand-written Canvas particle system |
| Styling | Plain CSS with design tokens (`src/styles/tokens.css`) |
| Contact | Web3Forms |
| Hosting | Vercel (auto-deploys from `main`) |

## 💻 Run it locally

**Requirements:** Node.js 18 or newer.

```bash
git clone https://github.com/Ashish-Minj1290/portfolio.git
cd portfolio
npm install
```

Create a `.env` file in the project root for the contact form (get a free key at [web3forms.com](https://web3forms.com)):

```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```

Then:

```bash
npm run dev        # start the dev server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

> Without a key the site still runs; the contact form falls back to opening Gmail.

## 📁 Project structure

```
├── public/              # favicon, résumé PDF, Netlify redirects
├── assets/              # source SVG library: logo, flora, textures
├── docs/                # design system and README media
└── src/
    ├── components/      # Navbar, Flora, SporeField, Reveal, GlowCard …
    ├── data/            # all site content: profile, projects, skills, résumé
    ├── hooks/           # useInView, useParallax, usePointerGlow …
    ├── pages/           # one file per route
    └── styles/          # tokens, base, layout and page styles
```

All content lives in `src/data/`, so updating the site rarely means touching a component:

| File | Contents |
|---|---|
| `profile.js` | Name, role, socials, about text, timeline |
| `projects.js` | Project catalogue and case-study fields |
| `skills.js` | Skill clusters and interests |
| `resume.js` | Structured résumé (also drives the print view) |

The full design system is documented in [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md).

## ☁️ Deployment

The site is deployed on **Vercel** and redeploys automatically on every push to `main`.
`vercel.json` rewrites all routes to `index.html` so deep links such as `/projects/trustchain-ai` work.
Set `VITE_WEB3FORMS_KEY` under *Project → Settings → Environment Variables* in Vercel.

## 📬 Contact

<a href="https://portfolio-chi-pied-0dfgr4u8md.vercel.app/contact"><img alt="Portfolio contact page" src="https://img.shields.io/badge/Portfolio-Contact%20form-5ce1e6?style=for-the-badge&logo=vercel&logoColor=white&labelColor=0a0f1a" /></a>
<a href="https://www.linkedin.com/in/ashish-minj-b1538b297/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-Ashish%20Minj-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
<a href="mailto:aasishtoppo1290@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-aasishtoppo1290%40gmail.com-ea4335?style=for-the-badge&logo=gmail&logoColor=white" /></a>
<a href="https://github.com/Ashish-Minj1290"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-Ashish--Minj1290-181717?style=for-the-badge&logo=github&logoColor=white" /></a>

<div align="center">
<br />
<sub>Designed and built by Ashish Minj · Open to AI/ML and analytics opportunities</sub>
</div>

# Bioluminescent Portfolio — "Living Canopy"

A personal portfolio for a B.Tech student, built as a dark garden that lights up as
you move through it. Six independently-routed pages, heavy but budgeted animation,
fully responsive, dark-only by design.

Built with **React + Vite + React Router + Framer Motion**. Particle system is
hand-written Canvas (no library).

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # -> dist/
npm run preview    # serve the production build
```

Node 18+ recommended.

---

## Routes

| Path | Page | Notes |
|---|---|---|
| `/` | Home | Parallax flora hero, cursor light-source, bento grid |
| `/about` | About | Bio, timeline, sticky fact card |
| `/projects` | Projects | Filterable grid (topic chips) |
| `/projects/:slug` | Project detail | Problem / approach / highlights / stack / prev-next |
| `/skills` | Skills | Glowing skill clusters, interests, certifications |
| `/resume` | Résumé | On-screen + **print-styled** (Ctrl/Cmd-P gives a clean PDF) |
| `/contact` | Contact | Validated form → opens mail client; social links |
| `*` | 404 | "Lost in the garden" |

Deep links work on Netlify (`public/_redirects`) and Vercel (`vercel.json`). For
other hosts, add an SPA fallback to `index.html`.

---

## Make it yours

All content is data — no need to touch components:

| File | What's in it |
|---|---|
| `src/data/profile.js` | Name, role, socials, hero copy, about text, timeline, **nav routes** |
| `src/data/projects.js` | Project catalogue + per-project case-study fields |
| `src/data/skills.js` | Skill clusters + areas of interest |
| `src/data/resume.js` | Structured résumé (also used by the print view) |
| `src/styles/tokens.css` | Full palette, type, spacing, motion, glow tokens |

Other tweaks:

- **Résumé PDF** — `public/resume.pdf` is your résumé; replace the file to update
  the download button.
- **Photo** — in `src/pages/About.jsx`, swap the `<Bloom />` in `.about-portrait__frame`
  for `<img src="/me.jpg" alt="Ashish Minj" />`.
- **Project screenshots / source links** — add `images: [{ src, alt }]` and a
  `links.github` URL to a project in `projects.js`; the "Screens" gallery and the
  "Source" button appear automatically.
- **Contact backend** — `Contact.jsx` currently builds a `mailto:`. Point `onSubmit`
  at Formspree, a serverless function, or your API instead.
- **Content source** — all copy in `src/data/*` is drawn from `resume_off2.pdf`; keep the
  two in sync when you update your résumé.

---

## Performance notes (target: interactive < 1s)

- Every route is `React.lazy`'d; `react`/`router` and `framer-motion` are split into
  their own long-cached chunks (`vite.config.js`).
- One fixed `<canvas>` for particles: DPR capped at 1.5, count scaled to viewport
  (24–90), animation **paused when the tab is hidden**, static frame for reduced motion.
- Fonts load with `display=swap` and `preconnect`; no blocking webfont.
- All imagery is inline SVG (`src/components/Flora.jsx`) — no raster assets on the
  critical path.
- Parallax, pointer-glow and sway all run on `transform`/`opacity` only and are
  disabled under `prefers-reduced-motion` (also honoured in CSS).

The source SVG asset library and the full design system live in `assets/` and
`docs/DESIGN-SYSTEM.md`. The three original mockups are in `mockups/`.

---

## Accessibility

Skip link, visible focus rings, `aria-current` nav, focus-trapped mobile menu with
`Esc` to close, form fields wired to `aria-invalid` / `aria-describedby`, progress
bars with `role="progressbar"`, route changes move focus to `<main>`, and every
motion effect has a reduced-motion path.

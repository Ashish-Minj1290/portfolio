# Bioluminescent Garden — Design System

A personal portfolio for a B.Tech college student. The concept: a dark garden at
night where every piece of content is a living, glowing organism. Navigation feels
like walking a luminous trail; sections bloom into view; the cursor stirs spores of
light.

---

## 1. Palette — "Multi-Spectrum Night"

Dark base, three bioluminescent accent families (cyan, violet, amber) used with
restraint so the page never turns into noise.

### Base / surfaces
| Token | Hex | Use |
|---|---|---|
| `--bg-abyss` | `#04070D` | Page backdrop, deepest layer |
| `--bg-soil` | `#0A0F1A` | Section background |
| `--bg-loam` | `#111826` | Raised cards, panels |
| `--bg-moss` | `#18202F` | Hover surface, input fields |
| `--line` | `#243044` | Hairline borders, dividers |
| `--line-glow` | `rgba(90,220,255,0.18)` | Lit borders on focus/hover |

### Text
| Token | Hex | Use |
|---|---|---|
| `--text-hi` | `#EAF6FF` | Headings, key figures |
| `--text` | `#B9C6D6` | Body copy |
| `--text-dim` | `#7A8B9E` | Captions, meta, labels |
| `--text-faint` | `#4B586B` | Disabled, watermark |

### Bioluminescent accents
| Token | Hex | Glow (shadow) | Meaning in the garden |
|---|---|---|---|
| `--cyan` | `#5CE1E6` | `rgba(92,225,230,0.55)` | Primary — links, focus, plankton pool |
| `--cyan-deep` | `#2BA8C9` | — | Cyan pressed / gradients |
| `--violet` | `#9A7CFF` | `rgba(154,124,255,0.50)` | Secondary — skills flora, headings accent |
| `--violet-deep` | `#6C4CE0` | — | Violet gradients |
| `--amber` | `#FFC46B` | `rgba(255,196,107,0.45)` | Tertiary — highlights, fireflies, CTAs |
| `--amber-deep` | `#E0912F` | — | Amber gradients |
| `--bloom-pink` | `#FF8FD0` | `rgba(255,143,208,0.40)` | Rare accent — active state, "new" tags |

### Gradients
- `--grad-aurora`: `linear-gradient(120deg, #5CE1E6 0%, #9A7CFF 55%, #FF8FD0 100%)`
- `--grad-pool`: `radial-gradient(ellipse at 50% 120%, rgba(92,225,230,0.25), transparent 70%)`
- `--grad-canopy`: `linear-gradient(180deg, #04070D 0%, #0A0F1A 40%, #0D1420 100%)`
- `--grad-cta`: `linear-gradient(135deg, #2BA8C9, #6C4CE0)`

### Accessibility
- Body text `--text` on `--bg-soil` ≈ 8.9:1. Headings `--text-hi` ≈ 15:1.
- Accents are used for large text, borders, icons and glow only — never body copy
  on dark. When accent text is needed at body size, use `--cyan` at ≥16px/600.
- Every glow has a non-glow fallback (solid border / underline) for reduced-transparency
  and forced-colors modes.

---

## 2. Typography

| Role | Family | Notes |
|---|---|---|
| Display / headings | `"Clash Display", "Space Grotesk", system-ui` | Tight tracking, 600–700 |
| Body / UI | `"Inter", system-ui, sans-serif` | 400 / 500 / 600 |
| Mono / code / meta | `"JetBrains Mono", ui-monospace` | Tags, timestamps, skill %s |

Type scale (rem, 1rem = 16px): 0.75 · 0.875 · 1 · 1.125 · 1.375 · 1.75 · 2.25 · 3 · 4 · 5.5
Line-height: 1.15 headings, 1.65 body. Measure: 62–72ch max for prose.

---

## 3. Spacing, radius, elevation

- Spacing scale (px): 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128
- Radius: `--r-sm 8` · `--r-md 14` · `--r-lg 22` · `--r-pill 999`
- Shadows (dark, so shadows are mostly *glow* + depth):
  - `--e-1`: `0 1px 0 rgba(255,255,255,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.7)`
  - `--e-2`: `0 12px 40px -16px rgba(0,0,0,0.75)`
  - `--glow-cyan`: `0 0 0 1px rgba(92,225,230,0.30), 0 0 32px -4px rgba(92,225,230,0.45)`
  - `--glow-violet`: `0 0 0 1px rgba(154,124,255,0.28), 0 0 32px -4px rgba(154,124,255,0.42)`
  - `--glow-amber`: `0 0 0 1px rgba(255,196,107,0.26), 0 0 30px -4px rgba(255,196,107,0.40)`

---

## 4. Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Enter, reveal |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Position changes |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful pop (buttons, tags) |
| `--dur-fast` | 160ms | Hover, tap feedback |
| `--dur-mid` | 320ms | Card reveal, nav |
| `--dur-slow` | 640ms | Section bloom, hero |
| ambient loops | 6–14s | Firefly drift, plant sway, pool shimmer |

Principles
1. **Bloom, don't slide.** Content scales 0.96→1 + fades + a soft glow that decays.
2. **Stagger** children 40–60ms for "the garden waking up."
3. **Cursor is a light source.** A radial glow follows the pointer on the hero and
   on interactive clusters (throttled, GPU transform only).
4. **Respect `prefers-reduced-motion`** — kill loops and parallax, keep opacity fades
   at `--dur-fast`, freeze particles at a pleasant resting frame.
5. Everything animatable is `transform` / `opacity` / `filter` only. No layout thrash.

---

## 5. Performance budget (target: interactive < 1s on mid-range laptop / 4G)

- Route-level code splitting; hero is the only above-the-fold JS chunk.
- Particles: single `<canvas>`, capped DPR at 1.5, ≤ 90 particles desktop / ≤ 35 mobile,
  paused when tab hidden or offscreen (IntersectionObserver).
- SVG assets inline-critical (logo, hero flora) — rest lazy via `<img loading="lazy">`.
- Fonts: `font-display: swap`, preload the two display weights, subset Latin.
- No animation library on the critical path; use the Web Animations API + CSS.
  Framer Motion (if used) loaded only on routes that need layout animation.
- Images: AVIF/WebP, responsive `srcset`, blurhash/LQIP placeholder.
- Total critical CSS inlined ≤ 14kB; initial JS ≤ 90kB gzip.

---

## 6. Asset library (in `assets/`)

| File | What it is |
|---|---|
| `logo/mark.svg` | Monogram inside a glowing leaf — favicon + nav |
| `logo/wordmark.svg` | Mark + name lockup |
| `svg/bg-canopy.svg` | Full-bleed layered background gradient + faint canopy |
| `svg/pool.svg` | Glowing plankton pool (hero base / footer) |
| `svg/mushroom-cyan.svg` `svg/mushroom-violet.svg` `svg/mushroom-amber.svg` | Glow-cap mushroom trio |
| `svg/fern.svg` | Luminous unfurling fern frond |
| `svg/bloom.svg` | Multi-petal night flower with pulsing core |
| `svg/vine.svg` | Trailing tendril with node-lights (section divider) |
| `svg/lily-pad.svg` | Floating pad with rim light |
| `svg/spores.svg` | Particle sprite sheet fallback (static) |
| `svg/firefly.svg` | Single firefly with halo |
| `svg/constellation.svg` | Dotted trail connecting nav points |
| `textures/grain.svg` | Tiling film grain overlay (2% opacity) |
| `textures/vignette.svg` | Soft edge darkening |
| `icons/*.svg` | UI + social icons drawn as thin luminous line-work |

All SVGs: `currentColor` where sensible, named gradient IDs prefixed `bg-` to avoid
collisions, 24px icon grid with 1.5 stroke.

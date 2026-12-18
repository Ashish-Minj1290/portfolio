# Asset Library — Bioluminescent Garden Portfolio

All assets are hand-built SVG (crisp at any size, tiny, animatable). Colours follow
`docs/DESIGN-SYSTEM.md`. Gradient IDs are namespaced `bg-*` to prevent collisions
when multiple SVGs are inlined on one page.

```
assets/
├─ logo/
│  ├─ mark.svg          64×64  leaf + glowing core  (nav, loader)
│  ├─ wordmark.svg      320×64 mark + name lockup   (header, footer)  ← edit the <text>
│  └─ favicon.svg       32×32  rounded-tile favicon
├─ svg/
│  ├─ bg-canopy.svg     1440×900 full-bleed layered night-garden gradient
│  ├─ pool.svg          600×240  glowing plankton pool (hero base / footer)
│  ├─ mushroom-cyan.svg     120×160
│  ├─ mushroom-violet.svg   120×160
│  ├─ mushroom-amber.svg    120×160
│  ├─ fern.svg          160×220  unfurling luminous frond
│  ├─ bloom.svg         160×160  8-petal night flower, pulsing core
│  ├─ vine.svg          1200×80  horizontal section divider with node-lights
│  ├─ lily-pad.svg      160×120  floating pad, rim light
│  ├─ firefly.svg       40×40    single firefly + halo (particle sprite)
│  ├─ spores.svg        400×300  static fallback for the particle canvas
│  └─ constellation.svg 400×60   dotted trail for nav / stepper
├─ textures/
│  ├─ grain.svg         200×200 tiling film grain, ~4% (overlay, mix-blend soft-light)
│  └─ vignette.svg      edge darkening (position: fixed, pointer-events: none)
└─ icons/
   └─ icons.svg         <symbol> sprite — #i-home #i-about #i-projects #i-skills
                        #i-contact #i-arrow-ur #i-external #i-download #i-menu
                        #i-close #i-github #i-linkedin #i-x #i-mail #i-spark #i-scroll
```

## Usage notes
- **Icons:** `<svg class="icon"><use href="/assets/icons/icons.svg#i-home"/></svg>`.
  They inherit `currentColor`; add `filter: drop-shadow(0 0 6px currentColor)` for glow.
- **Backgrounds:** `bg-canopy.svg` as a `position: fixed` layer behind everything;
  `grain.svg` + `vignette.svg` as fixed overlays with `pointer-events: none`.
- **Flora:** place mushrooms/fern/bloom absolutely around hero and section corners;
  drive gentle sway with a CSS `@keyframes` on `transform: rotate()` (2–4°, 6–10s).
- **Particles:** runtime uses a `<canvas>` seeded from `firefly.svg`'s look;
  `spores.svg` is the reduced-motion / no-JS fallback.
- **Reduced motion / forced colours:** every glow has a solid-border fallback; test with
  `@media (prefers-reduced-motion: reduce)` and `(forced-colors: active)`.

## To personalise
1. `logo/wordmark.svg` — replace `YOUR NAME` and the tagline.
2. Swap accent hexes in `docs/DESIGN-SYSTEM.md` if you want a different spectrum.
3. Add project thumbnails to `assets/projects/` (AVIF/WebP, 1200×800, + LQIP).

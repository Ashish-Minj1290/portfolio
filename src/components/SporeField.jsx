import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const COLORS = ["#5CE1E6", "#9A7CFF", "#FFC46B", "#FF8FD0"];

/**
 * A single fixed <canvas> of drifting, twinkling spores behind the whole app.
 * Perf guards: DPR capped at 1.5, particle count scaled to viewport, animation
 * paused when the tab is hidden, and a static frame drawn for reduced motion.
 */
export default function SporeField() {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let parts = [];
    let raf = 0;
    let running = false;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.width = Math.floor(window.innerWidth * dpr);
      H = canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
    };

    const seed = () => {
      const area = window.innerWidth * window.innerHeight;
      const count = Math.round(Math.min(90, Math.max(24, area / 22000)));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: (Math.random() * 1.7 + 0.6) * dpr,
        vx: (Math.random() - 0.5) * 0.12 * dpr,
        vy: (-Math.random() * 0.22 - 0.03) * dpr,
        a: Math.random() * 0.5 + 0.12,
        tw: Math.random() * Math.PI * 2,
        tws: Math.random() * 0.03 + 0.008,
        c: COLORS[(Math.random() * COLORS.length) | 0],
      }));
    };

    const draw = (animate) => {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          p.tw += p.tws;
          if (p.y < -12) {
            p.y = H + 12;
            p.x = Math.random() * W;
          }
          if (p.x < -12) p.x = W + 12;
          else if (p.x > W + 12) p.x = -12;
        }
        const alpha = animate ? p.a * (0.55 + 0.45 * Math.sin(p.tw)) : p.a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = alpha;
        ctx.shadowColor = p.c;
        ctx.shadowBlur = 8 * dpr;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    };

    const loop = () => {
      draw(true);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!running && !reduced) {
        running = true;
        loop();
      }
    };
    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    seed();
    if (reduced) draw(false);
    else start();

    let rt = 0;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        resize();
        seed();
        if (reduced) draw(false);
      }, 180);
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      clearTimeout(rt);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return <canvas ref={ref} className="spore-canvas" aria-hidden="true" />;
}

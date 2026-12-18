import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Attach the returned ref to a container. Any descendant with `data-depth="0.2"`
 * gets a translateY proportional to how far the container is from viewport centre.
 * One shared scroll listener, rAF-throttled, transform-only. No-ops for reduced motion.
 */
export function useParallax() {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const layers = Array.from(el.querySelectorAll("[data-depth]"));
    if (!layers.length) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const centre = rect.top + rect.height / 2 - window.innerHeight / 2;
      for (const layer of layers) {
        const depth = parseFloat(layer.dataset.depth) || 0;
        layer.style.transform = `translate3d(0, ${(-centre * depth).toFixed(2)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return ref;
}

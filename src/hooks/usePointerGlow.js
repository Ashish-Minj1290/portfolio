import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Turns a container into a light source: a `.pointer-glow` child follows the cursor,
 * and the container gets `has-pointer` while the pointer is inside.
 * rAF-throttled, transform-only, disabled for reduced motion and coarse pointers.
 */
export function usePointerGlow() {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const glow = el.querySelector(".pointer-glow");
    let raf = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      raf = 0;
      if (glow) glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onEnter = () => el.classList.add("has-pointer");
    const onLeave = () => el.classList.remove("has-pointer");

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return ref;
}

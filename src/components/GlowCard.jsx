import { useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/**
 * A surface whose inner radial highlight (::before, positioned by --mx/--my)
 * tracks the pointer. rAF-throttled; inert for reduced motion / touch.
 */
export default function GlowCard({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const rafRef = useRef(0);
  const reduced = usePrefersReducedMotion();

  const onMove = (e) => {
    if (reduced) return;
    const el = ref.current;
    if (!el || rafRef.current) return;
    const { clientX, clientY } = e;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - r.left}px`);
      el.style.setProperty("--my", `${clientY - r.top}px`);
    });
  };

  return (
    <Tag ref={ref} className={className} onPointerMove={onMove} {...rest}>
      {children}
    </Tag>
  );
}

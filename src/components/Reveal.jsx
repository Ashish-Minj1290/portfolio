import { useInView } from "../hooks/useInView";

/**
 * Fades + rises its children in when scrolled into view (CSS handles the transition;
 * `prefers-reduced-motion` short-circuits it). `delay` staggers siblings.
 */
export default function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

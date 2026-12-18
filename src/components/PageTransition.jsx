import { motion, useReducedMotion } from "framer-motion";

/** Fade + gentle bloom on route enter/exit. Collapses to a plain fade for reduced motion. */
export default function PageTransition({ children }) {
  const reduce = useReducedMotion();

  const variants = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 16, scale: 0.992, filter: "blur(6px)" },
        animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
        exit: { opacity: 0, y: -10, scale: 0.996, filter: "blur(4px)" },
      };

  return (
    <motion.div
      className="route-view"
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: reduce ? 0.2 : 0.44, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

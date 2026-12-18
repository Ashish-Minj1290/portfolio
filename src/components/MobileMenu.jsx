import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { profile, routes } from "../data/profile";
import Icon from "./Icon";

const FIREFLIES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  delay: `${(i % 7) * -1.3}s`,
  dur: `${7 + (i % 5)}s`,
}));

const socialIcon = { github: "github", linkedin: "linkedin", x: "x", mail: "mail" };

export default function MobileMenu({ open, onClose }) {
  const panelRef = useRef(null);
  const firstLinkRef = useRef(null);

  // lock scroll, focus first link, Esc to close, basic focus trap
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstLinkRef.current?.focus(), 40);

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const nodes = panelRef.current?.querySelectorAll(
          'a[href], button:not([disabled])'
        );
        if (!nodes || !nodes.length) return;
        const list = Array.from(nodes);
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="mmenu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mmenu__fireflies" aria-hidden="true">
            {FIREFLIES.map((f, i) => (
              <i key={i} style={{ left: f.left, top: f.top, animationDelay: f.delay, animationDuration: f.dur }} />
            ))}
          </div>

          <button
            className="nav__toggle"
            style={{ position: "absolute", top: 14, right: "var(--pad-x)" }}
            aria-label="Close menu"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>

          <nav className="mmenu__list" aria-label="Primary">
            {routes.map((r, i) => (
              <motion.div
                key={r.to}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <NavLink
                  to={r.to}
                  end={r.to === "/"}
                  className="mmenu__link"
                  onClick={onClose}
                  ref={i === 0 ? firstLinkRef : undefined}
                >
                  <span className="n">{r.n}</span>
                  {r.label}
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <div className="mmenu__footer">
            {profile.socials.map((s) => (
              <a
                key={s.id}
                className="mmenu__social"
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
              >
                <Icon name={socialIcon[s.id] || "external"} />
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

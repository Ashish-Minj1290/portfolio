import { useEffect } from "react";

const BASE = "Ashish Minj";

/**
 * Sets <title> and the meta description for a route. Keeps things dependency-free
 * (no react-helmet) — fine for a client-rendered portfolio.
 */
export function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — ${BASE}` : `${BASE} — Bioluminescent Portfolio`;

    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }
  }, [title, description]);
}

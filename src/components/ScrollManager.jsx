import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** On every route change: jump to top and move focus to <main> for screen-reader/keyboard users. */
export default function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const main = document.getElementById("main");
    if (main) {
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
    }
  }, [pathname]);

  return null;
}

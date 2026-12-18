import { useScrolled } from "../hooks/useScrolled";
import Icon from "./Icon";

export default function BackToTop() {
  const show = useScrolled(640);
  return (
    <button
      className="to-top"
      data-show={show}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <Icon name="arrow-up" />
    </button>
  );
}

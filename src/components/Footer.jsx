import { Link } from "react-router-dom";
import { profile, routes } from "../data/profile";
import Icon from "./Icon";

const socialIcon = { github: "github", linkedin: "linkedin", x: "x", mail: "mail" };
const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__cta">
          <h3>
            Let&rsquo;s make something <em className="aurora-text">glow</em>.
          </h3>
          <p>
            {profile.availability} — and always up for a conversation about models, data and
            strategy. The garden&rsquo;s open.
          </p>
          <Link className="btn" to="/contact">
            <Icon name="mail" />
            Start a conversation
          </Link>
        </div>

        <nav className="footer__col" aria-label="Pages">
          <h4>Pages</h4>
          {routes.map((r) => (
            <Link key={r.to} to={r.to}>
              {r.label}
            </Link>
          ))}
        </nav>

        <nav className="footer__col" aria-label="Elsewhere">
          <h4>Elsewhere</h4>
          {profile.socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name={socialIcon[s.id] || "external"} style={{ width: 15, height: 15, display: "inline", verticalAlign: "-2px", marginRight: 8 }} />
              {s.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="container footer__base">
        <span>
          &copy; {YEAR} {profile.name}. Grown in a bioluminescent garden.
        </span>
        <span>React · Vite · Framer Motion · hand-built SVG</span>
      </div>
    </footer>
  );
}

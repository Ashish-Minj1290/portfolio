import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { profile, routes } from "../data/profile";
import { useScrolled } from "../hooks/useScrolled";
import Icon from "./Icon";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const scrolled = useScrolled(10);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="nav" data-scrolled={scrolled}>
        <div className="nav__inner">
          <Link to="/" className="brand" aria-label={`${profile.name} — home`}>
            <span className="brand__mark" aria-hidden="true" />
            <span className="brand__name">
              {profile.name}
              <span>{profile.tagline}</span>
            </span>
          </Link>

          <nav className="nav__links" aria-label="Primary">
            {routes.map((r) => (
              <NavLink
                key={r.to}
                to={r.to}
                end={r.to === "/"}
                className="nav__link"
              >
                {r.label}
              </NavLink>
            ))}
            <Link className="btn nav__cta" to="/resume">
              <Icon name="download" />
              Résumé
            </Link>
          </nav>

          <button
            className="nav__toggle"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

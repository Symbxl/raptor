import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { BUSINESS } from "../config";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/residential", label: "Residential" },
  { to: "/commercial", label: "Commercial" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="topbar">
        <div className="container topbar-inner">
          <a href={BUSINESS.phoneHref} className="topbar-phone">
            ☎ {BUSINESS.phone}
          </a>
        </div>
      </div>

      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/assets/images/logo.png" alt="Raptor Roofing" />
        </Link>

        <nav className={`nav ${open ? "is-open" : ""}`}>
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <a href="#estimate" className="nav-cta-mobile" onClick={() => setOpen(false)}>
            Free Estimate
          </a>
        </nav>

        <div className="nav-actions">
          <Link to="/contact" className="btn btn-primary nav-cta">
            Free Estimate
          </Link>
          <button
            className={`hamburger ${open ? "is-open" : ""}`}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}

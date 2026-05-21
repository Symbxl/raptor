import React from "react";
import { Link } from "react-router-dom";

// Compact hero banner used at the top of interior pages.
export default function PageHero({ eyebrow, title, subtitle, image, crumb }) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg" style={{ backgroundImage: `url(${image})` }} />
      <div className="page-hero-overlay" />
      <div className="container page-hero-inner">
        {crumb && (
          <nav className="crumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{crumb}</span>
          </nav>
        )}
        {eyebrow && <span className="eyebrow eyebrow-light">{eyebrow}</span>}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

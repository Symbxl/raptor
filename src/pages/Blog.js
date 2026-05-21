import React, { useState } from "react";
import { Link } from "react-router-dom";
import { POSTS, formatDate } from "../data/blog";
import PageHero from "../components/PageHero";
import CtaSection from "../components/CtaSection";
import Reveal from "../components/Reveal";

export default function Blog() {
  const categories = ["All", ...new Set(POSTS.map((p) => p.category))];
  const [active, setActive] = useState("All");

  const posts =
    active === "All" ? POSTS : POSTS.filter((p) => p.category === active);
  const [featured, ...rest] = POSTS;

  return (
    <>
      <PageHero
        crumb="Blog"
        eyebrow="Raptor Roofing Blog"
        title="Roofing Tips, Guides & Advice"
        subtitle="Practical insight from Utah's trusted local roofer — so you can make confident decisions about your roof."
        image="/assets/images/roof4.jpg"
      />

      {/* Featured post */}
      <section className="section">
        <div className="container">
          <Reveal>
            <Link to={`/blog/${featured.slug}`} className="featured-post">
              <div
                className="featured-post-img"
                style={{ backgroundImage: `url(${featured.image})` }}
              />
              <div className="featured-post-body">
                <span className="blog-tag">Featured · {featured.category}</span>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <span className="blog-meta">
                  {formatDate(featured.date)} · {featured.readMinutes} min read
                </span>
                <span className="text-link">Read Article →</span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Filters + grid */}
      <section className="section section-muted">
        <div className="container">
          <div className="blog-filters">
            {categories.map((c) => (
              <button
                key={c}
                className={`filter-chip ${active === c ? "is-active" : ""}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="blog-grid">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link to={`/blog/${p.slug}`} className="blog-card">
                  <div
                    className="blog-card-img"
                    style={{ backgroundImage: `url(${p.image})` }}
                  />
                  <div className="blog-card-body">
                    <span className="blog-tag">{p.category}</span>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <span className="blog-meta">
                      {formatDate(p.date)} · {p.readMinutes} min read
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          {posts.length === 0 && (
            <p className="blog-empty">No articles in this category yet.</p>
          )}
          {/* keep `rest` referenced for clarity of featured/rest split */}
          <span hidden>{rest.length}</span>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

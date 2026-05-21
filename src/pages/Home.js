import React from "react";
import { Link } from "react-router-dom";
import { BUSINESS } from "../config";
import { SERVICE_GROUPS, WHY_US } from "../data/services";
import { POSTS, formatDate } from "../data/blog";
import EstimateForm from "../components/EstimateForm";
import Reveal from "../components/Reveal";

function GoogleIcon() {
  return (
    <svg
      className="google-icon"
      viewBox="0 0 48 48"
      width="20"
      height="20"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"
      />
      <path
        fill="#34A853"
        d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"
      />
      <path
        fill="#FBBC05"
        d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z"
      />
      <path
        fill="#EA4335"
        d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero" id="estimate">
        <div className="hero-bg" style={{ backgroundImage: "url(/assets/images/hero.webp)" }} />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-badge">
              <span className="hero-badge-star">★</span>
              Voted Best of Utah Valley Roofing Contractor — 2025
            </span>
            <h1>
              Your Local, Trusted Roofer.
              <span className="hero-accent">Built to Last.</span>
            </h1>
            <p className="hero-sub">
              Restoring, remodeling, custom projects, or commercial — Raptor
              Roofing protects homes and businesses across Utah with roofs done
              right the first time. Replace it once.
            </p>
            <ul className="hero-points">
              <li>
                <span className="hero-check">✓</span>
                Serving the State of Utah Since 2020
              </li>
              <li>
                <span className="hero-check">✓</span>
                Provo-Orem Metropolitan Area &amp; The Greater Salt Lake City, UT
              </li>
              <li>
                <span className="hero-check">✓</span>
                Restoring, Remodeling, Custom Projects, Or Commercial… We Do It All
              </li>
            </ul>
            <div className="hero-actions">
              <a href="#lead" className="btn btn-primary btn-lg">
                Get My Free Estimate
              </a>
              <a href={BUSINESS.phoneHref} className="btn btn-ghost btn-lg">
                ☎ {BUSINESS.phone}
              </a>
            </div>
            <div className="hero-trust">
              <span className="hero-trust-stars">★★★★★</span>
              <span className="hero-trust-divider" />
              <span className="hero-trust-text">
                Trusted by Utah homeowners since {BUSINESS.foundedYear}
              </span>
            </div>
          </div>

          <div className="hero-form-card" id="lead">
            <img
              className="hero-award"
              src="/assets/images/award-best-of-2025.webp"
              alt="Daily Herald — Best of Utah Valley 2025, Readers' Choice 1st Place"
              width="152"
              height="152"
            />
            <EstimateForm compact />
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What We Do</span>
            <h2>Complete Roofing Solutions for Utah</h2>
            <p>
              From a single repair to a full commercial system, our crews handle
              every project with the same standard of craftsmanship.
            </p>
          </Reveal>

          <div className="service-cards">
            {SERVICE_GROUPS.map((g, i) => (
              <Reveal key={g.id} className="service-card" delay={i * 90}>
                <div
                  className="service-card-img"
                  style={{ backgroundImage: `url(${g.image})` }}
                />
                <div className="service-card-body">
                  <h3>{g.title}</h3>
                  <p>{g.blurb}</p>
                  <ul>
                    {g.items.slice(0, 3).map((it) => (
                      <li key={it.name}>{it.name}</li>
                    ))}
                  </ul>
                  <Link
                    to={
                      g.id === "residential"
                        ? "/residential"
                        : g.id === "commercial"
                        ? "/commercial"
                        : "/services"
                    }
                    className="text-link"
                  >
                    Explore {g.title} →
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- WHY US ---------- */}
      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head section-head-light">
            <span className="eyebrow eyebrow-light">Why Raptor Roofing</span>
            <h2>Talk to Your Local, Trusted Roofer</h2>
            <p>
              We're a Utah company that lives here, works here, and stands behind
              every roof in the community.
            </p>
          </Reveal>

          <div className="why-grid">
            {WHY_US.map((w, i) => (
              <Reveal key={w.title} className="why-card" delay={i * 70}>
                <div className="why-check">✓</div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROUD SPONSORS ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <img
              className="sponsors-banner"
              src="/sponsor.webp"
              alt="Proud Sponsors — A Roofin' Need"
            />
          </Reveal>

          <div className="sponsors-grid">
            <Reveal className="sponsor-card">
              <h3>We Are Proud Sponsors</h3>
              <p>
                From youth sports to community events, we invest in the
                neighborhoods we work in across Utah and Salt Lake County.
              </p>
            </Reveal>
            <Reveal className="sponsor-card" delay={90}>
              <h3>Raptor Roofing Scholarship</h3>
              <p>
                We're excited to support local students — congratulations to
                our 2025 Raptor Roofing Scholarship winner!
              </p>
            </Reveal>
            <Reveal className="sponsor-card" delay={180}>
              <h3>A Roofin' Need</h3>
              <p>
                Our community give-back program helps families facing a roofing
                hardship get the safe, dry home they deserve.
              </p>
            </Reveal>
          </div>

          <Reveal className="donate-band" delay={120}>
            <div className="donate-copy">
              <h3>Support A Roofin' Need</h3>
              <p>
                Every donation goes directly toward helping a Utah family in
                need. Scan the code to make a one-time or recurring gift —
                you'll cover the fees so 100% of your support reaches the cause.
              </p>
              <a
                href="https://www.xraptorroofing.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Donate Now
              </a>
            </div>
            <div className="donate-qr">
              <img
                src="/assets/images/donate-qr.png"
                alt="QR code to donate to A Roofin' Need"
              />
              <span>Scan to donate</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-head reviews-head">
            <div className="google-badge">
              <GoogleIcon />
              <span className="google-badge-label">Google Reviews</span>
              <span className="google-badge-stars">★★★★★</span>
              <span className="google-badge-score">5.0</span>
            </div>
            <h2>What Our Clients Say</h2>
            <p>
              Don't just take our word for it — hear from the Utah homeowners
              we've helped protect their homes.
            </p>
          </Reveal>
          <div className="testimonials">
            {[
              {
                q: "Raptor handled our entire insurance claim after a hailstorm. They met the adjuster, documented everything, and our new roof looks incredible. Couldn't be easier.",
                n: "Megan T.",
                c: "Springville, UT",
                d: "2 weeks ago",
              },
              {
                q: "Fast, honest, and professional from the free inspection to cleanup. The crew treated our home like their own. Highly recommend to anyone in Utah County.",
                n: "David R.",
                c: "Orem, UT",
                d: "1 month ago",
              },
              {
                q: "We added permanent lighting along with our new roof and it's a game changer. No more ladders at the holidays. The whole team was a pleasure.",
                n: "Ashley P.",
                c: "Lehi, UT",
                d: "1 month ago",
              },
            ].map((t, i) => (
              <Reveal key={t.n} className="testimonial" delay={i * 90}>
                <div className="testimonial-top">
                  <div className="stars">★★★★★</div>
                  <GoogleIcon />
                </div>
                <blockquote>“{t.q}”</blockquote>
                <a className="read-more" href="/contact">
                  Read more
                </a>
                <div className="testimonial-author">
                  <span className="testimonial-avatar">
                    {t.n.charAt(0)}
                  </span>
                  <div className="testimonial-author-meta">
                    <strong>{t.n}</strong>
                    <span>{t.d}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="reviews-footer" delay={120}>
            <a
              className="reviews-all-link"
              href="https://www.google.com/search?q=raptor+roofing+utah+reviews"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GoogleIcon />
              View all reviews on Google
            </a>
          </Reveal>
        </div>
      </section>

      {/* ---------- SERVICE AREA ---------- */}
      <section className="section">
        <div className="container area-grid">
          <Reveal className="area-copy">
            <span className="eyebrow">Service Area</span>
            <h2>Proudly Serving the State of Utah</h2>
            <p>{BUSINESS.serviceArea}</p>
            <div className="area-chips">
              {BUSINESS.cities.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <Link to="/contact" className="btn btn-primary">
              Check Availability in Your Area
            </Link>
          </Reveal>
          <Reveal className="area-img" delay={120}>
            <img src="/assets/images/utah.jpg" alt="Utah roofing service area" />
          </Reveal>
        </div>
      </section>

      {/* ---------- BLOG PREVIEW ---------- */}
      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-head section-head-row">
            <div>
              <span className="eyebrow">From the Blog</span>
              <h2>Roofing Tips & Advice</h2>
            </div>
            <Link to="/blog" className="btn btn-outline">View All Articles</Link>
          </Reveal>
          <div className="blog-grid">
            {POSTS.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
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
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="cta-band">
        <div className="cta-band-bg" style={{ backgroundImage: "url(/assets/images/roof3.jpg)" }} />
        <div className="cta-band-overlay" />
        <div className="container cta-band-grid">
          <Reveal className="cta-band-copy">
            <h2>Ready for a Roof That's Done Right?</h2>
            <p>
              Schedule a free, no-obligation inspection today. It's the easiest
              call you'll make all year.
            </p>
            <div className="hero-actions">
              <a href={BUSINESS.phoneHref} className="btn btn-primary btn-lg">
                ☎ Call {BUSINESS.phone}
              </a>
              <a href={BUSINESS.smsHref} className="btn btn-ghost btn-lg">
                💬 Text Us
              </a>
            </div>
          </Reveal>
          <Reveal className="cta-band-form" delay={120}>
            <EstimateForm compact heading="Request Your Estimate" />
          </Reveal>
        </div>
      </section>
    </>
  );
}

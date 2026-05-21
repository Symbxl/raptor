import React from "react";
import { BUSINESS } from "../config";
import { WHY_US } from "../data/services";
import PageHero from "../components/PageHero";
import CtaSection from "../components/CtaSection";
import Reveal from "../components/Reveal";

export default function About() {
  return (
    <>
      <PageHero
        crumb="About Us"
        eyebrow="About Raptor Roofing"
        title="Building Communities, One Roof at a Time"
        subtitle="A locally owned Utah roofing company built on honest work, quality craftsmanship, and a genuine commitment to our neighbors."
        image="/assets/images/utah.jpg"
      />

      <section className="section">
        <div className="container split">
          <Reveal className="split-copy">
            <span className="eyebrow">Our Story</span>
            <h2>Serving the State of Utah Since {BUSINESS.foundedYear}</h2>
            <p>
              Raptor Roofing started with a simple idea: Utah homeowners and
              businesses deserve a roofer they can actually trust. Since {BUSINESS.foundedYear},
              we've grown into a full-service team handling everything from
              storm repairs to custom new construction — and we've never lost
              sight of where we started.
            </p>
            <p>
              We're proud to have been recognized as a 2025 Best of Utah Valley
              roofing contractor. But what matters most to us isn't an award —
              it's the trust of the families and business owners who count on
              their roof every single day.
            </p>
            <p>
              "Building Communities" isn't just our tagline. We sponsor local
              causes and fund the Raptor Roofing Scholarship because the
              communities we work in are the communities we live in.
            </p>
          </Reveal>
          <Reveal className="split-img" delay={120}>
            <img src="/assets/images/roof-replacement.jpg" alt="Raptor Roofing crew at work" />
          </Reveal>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head section-head-light">
            <span className="eyebrow eyebrow-light">Our Values</span>
            <h2>What Sets Raptor Roofing Apart</h2>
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

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">By the Numbers</span>
            <h2>A Track Record You Can Trust</h2>
          </Reveal>
          <div className="stat-row">
            <div className="stat"><strong>2020</strong><span>Serving Utah since</span></div>
            <div className="stat"><strong>5★</strong><span>Homeowner rating</span></div>
            <div className="stat"><strong>2025</strong><span>Best of Utah Valley</span></div>
            <div className="stat"><strong>100%</strong><span>Free inspections</span></div>
          </div>
        </div>
      </section>

      <CtaSection
        title="Take Care of Your Home With the Best Around"
        text="Experience the difference of working with Utah's local, trusted roofer. Your free inspection is one call away."
      />
    </>
  );
}

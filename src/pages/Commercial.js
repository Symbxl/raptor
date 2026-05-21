import React from "react";
import { SERVICE_GROUPS } from "../data/services";
import PageHero from "../components/PageHero";
import CtaSection from "../components/CtaSection";
import Reveal from "../components/Reveal";

export default function Commercial() {
  const group = SERVICE_GROUPS.find((g) => g.id === "commercial");

  return (
    <>
      <PageHero
        crumb="Commercial"
        eyebrow="Commercial Roofing"
        title="Roofing That Keeps Your Business Running"
        subtitle="Expert solutions designed for performance, efficiency, and long-term protection — so your business stays covered and running strong."
        image="/assets/images/commercial.png"
      />

      <section className="section">
        <div className="container split">
          <Reveal className="split-img" delay={120}>
            <img src="/assets/images/tpo.png" alt="Commercial flat roof system" />
          </Reveal>
          <Reveal className="split-copy">
            <span className="eyebrow">Built for Business</span>
            <h2>Performance & Efficiency, Long-Term</h2>
            <p>
              A commercial roof is a major asset — and a major risk if it fails.
              Our crews install and maintain flat and low-slope systems built to
              protect your inventory, equipment, and team from the elements.
            </p>
            <p>
              We schedule work to minimize disruption to your operations, and our
              silicone coating systems can extend the life of an aging roof for a
              fraction of the cost of full replacement.
            </p>
            <ul className="check-list">
              <li>Flat & low-slope roof replacement</li>
              <li>Fast, reliable leak and storm repairs</li>
              <li>Energy-efficient silicone coating systems</li>
              <li>Scheduling that works around your business</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Commercial Services</span>
            <h2>How We Help Business Owners</h2>
          </Reveal>
          <div className="detail-cards">
            {group.items.map((it, i) => (
              <Reveal key={it.name} className="detail-card" delay={i * 90}>
                <h3>{it.name}</h3>
                <p>{it.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Protect Your Commercial Property"
        text="Get a free roof assessment and a clear plan to keep your business covered for years to come."
      />
    </>
  );
}

import React from "react";
import { SERVICE_GROUPS } from "../data/services";
import PageHero from "../components/PageHero";
import CtaSection from "../components/CtaSection";
import Reveal from "../components/Reveal";

export default function Residential() {
  const group = SERVICE_GROUPS.find((g) => g.id === "residential");

  return (
    <>
      <PageHero
        crumb="Residential"
        eyebrow="Residential Roofing"
        title="A Roof Built to Protect Your Home"
        subtitle="Durable, high-quality roofs that boost curb appeal and stand up to Utah's toughest weather — year after year."
        image="/assets/images/roof-replacement.jpg"
      />

      <section className="section">
        <div className="container split">
          <Reveal className="split-copy">
            <span className="eyebrow">Replace It Once</span>
            <h2>Time for a Roof Replacement?</h2>
            <p>
              When your roof starts showing its age — or has taken one too many
              hits from Utah's unpredictable weather — it may be time for a fresh
              start. We install premium shingles, metal, and aluminum, with
              economical options too, so there's a right fit for every home and
              budget.
            </p>
            <p>
              Every project starts with a free, no-obligation inspection. We
              photograph everything, explain exactly what we find, and give you
              honest guidance on whether to repair or replace.
            </p>
            <ul className="check-list">
              <li>Full tear-off and rebuild done to manufacturer spec</li>
              <li>Premium shingle, metal, and aluminum options</li>
              <li>Thorough cleanup and magnetic nail sweep</li>
              <li>Financing available to fit your budget</li>
            </ul>
          </Reveal>
          <Reveal className="split-img" delay={120}>
            <img src="/assets/images/roof3.jpg" alt="Residential roof replacement" />
          </Reveal>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Residential Services</span>
            <h2>How We Help Homeowners</h2>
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
        title="Not Sure What Your Roof Needs?"
        text="Schedule a free, no-obligation inspection for peace of mind — and an honest answer from your local Utah roofer."
      />
    </>
  );
}

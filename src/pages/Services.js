import React from "react";
import { Link } from "react-router-dom";
import { SERVICE_GROUPS } from "../data/services";
import PageHero from "../components/PageHero";
import CtaSection from "../components/CtaSection";
import Reveal from "../components/Reveal";

export default function Services() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Our Services"
        title="Restoring, Remodeling, Custom & Commercial — We Do It All"
        subtitle="One trusted local team for every roofing need, from a single repair to a full custom build."
        image="/assets/images/roof4.jpg"
      />

      {SERVICE_GROUPS.map((group, gi) => (
        <section
          key={group.id}
          id={group.id}
          className={`section ${gi % 2 ? "section-muted" : ""}`}
        >
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">{group.title}</span>
              <h2>{group.title}</h2>
              <p>{group.blurb}</p>
            </Reveal>
            <div className="detail-cards">
              {group.items.map((it, i) => (
                <Reveal key={it.name} className="detail-card" delay={i * 70}>
                  <h3>{it.name}</h3>
                  <p>{it.text}</p>
                </Reveal>
              ))}
            </div>
            {group.id !== "specialties" && (
              <div className="section-cta">
                <Link
                  to={group.id === "residential" ? "/residential" : "/commercial"}
                  className="btn btn-outline"
                >
                  More on {group.title} →
                </Link>
              </div>
            )}
          </div>
        </section>
      ))}

      <CtaSection />
    </>
  );
}

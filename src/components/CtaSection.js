import React from "react";
import { BUSINESS } from "../config";
import EstimateForm from "./EstimateForm";

// Reusable bottom-of-page conversion section.
export default function CtaSection({
  title = "Schedule Your Free Inspection",
  text = "No pressure, no obligation — just an honest look at your roof from Utah's trusted local roofer.",
}) {
  return (
    <section className="cta-band">
      <div className="cta-band-bg" style={{ backgroundImage: "url(/assets/images/roof4.jpg)" }} />
      <div className="cta-band-overlay" />
      <div className="container cta-band-grid">
        <div className="cta-band-copy">
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="hero-actions">
            <a href={BUSINESS.phoneHref} className="btn btn-primary btn-lg">
              ☎ Call {BUSINESS.phone}
            </a>
            <a href={BUSINESS.smsHref} className="btn btn-ghost btn-lg">
              💬 Text Us
            </a>
          </div>
        </div>
        <div className="cta-band-form">
          <h3>Request your free estimate</h3>
          <EstimateForm compact />
        </div>
      </div>
    </section>
  );
}

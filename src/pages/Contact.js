import React from "react";
import { BUSINESS } from "../config";
import PageHero from "../components/PageHero";
import EstimateForm from "../components/EstimateForm";
import Reveal from "../components/Reveal";

export default function Contact() {
  return (
    <>
      <PageHero
        crumb="Contact Us"
        eyebrow="Contact Us"
        title="Let's Get Started"
        subtitle="Schedule a free, no-obligation inspection — or just ask us a question. We're happy to help."
        image="/assets/images/roof3.jpg"
      />

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <span className="eyebrow">Get In Touch</span>
            <h2>Talk to Your Local, Trusted Roofer</h2>
            <p>
              Call or text us directly, or send the form and we'll reach out to
              schedule your free estimate — often the same day.
            </p>

            <ul className="contact-list">
              <li>
                <span className="contact-ico">☎</span>
                <div>
                  <strong>Call or Text</strong>
                  <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
                </div>
              </li>
              <li>
                <span className="contact-ico">✉</span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
                </div>
              </li>
              <li>
                <span className="contact-ico">📍</span>
                <div>
                  <strong>Office</strong>
                  <span>{BUSINESS.address}</span>
                </div>
              </li>
              {BUSINESS.hours.map((h) => (
                <li key={h.label}>
                  <span className="contact-ico">🕒</span>
                  <div>
                    <strong>{h.label} Hours</strong>
                    <span>{h.value}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="contact-social">
              <a href={BUSINESS.facebook} target="_blank" rel="noreferrer">Facebook</a>
              <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </Reveal>

          <Reveal className="contact-form-card" delay={120}>
            <h2>Request Your Free Estimate</h2>
            <p className="contact-form-sub">
              Fill out the form below and we'll be in touch right away.
            </p>
            <EstimateForm />
          </Reveal>
        </div>
      </section>

      <section className="map-section">
        <iframe
          title="Raptor Roofing location"
          src="https://www.google.com/maps?q=198%20W%203450%20N%20Spanish%20Fork%20UT%2084663&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}

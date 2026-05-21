import React, { useState } from "react";
import { FORMSPREE_ENDPOINT, BUSINESS } from "../config";

const SERVICES = [
  "Roof Replacement",
  "Roof Repair",
  "Free Inspection",
  "Commercial Roofing",
  "Storm / Insurance Claim",
  "Permanent Lighting",
  "Metal Roofing",
  "Other",
];

const EMPTY = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  address: "",
  service: "",
  message: "",
};

// High-converting lead form. Posts to Formspree when configured; otherwise
// falls back to opening the visitor's email client pre-filled.
export default function EstimateForm({
  compact = false,
  heading = "Free Same-Day Estimate",
}) {
  const [data, setData] = useState(EMPTY);
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [errors, setErrors] = useState({});

  const update = (e) =>
    setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const validate = () => {
    const err = {};
    if (!data.firstName.trim()) err.firstName = "Please enter your first name.";
    if (!data.lastName.trim()) err.lastName = "Please enter your last name.";
    if (!data.phone.trim()) err.phone = "We need a phone number to reach you.";
    if (!data.service) err.service = "Choose what you need help with.";
    if (!consent) err.consent = "Please accept to continue.";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const mailtoFallback = () => {
    const body = encodeURIComponent(
      `Name: ${data.firstName} ${data.lastName}\nPhone: ${data.phone}\n` +
        `Email: ${data.email}\nAddress: ${data.address}\n` +
        `Service: ${data.service}\n\n${data.message}`
    );
    window.location.href =
      `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
        "Free Estimate Request — " + data.service
      )}&body=${body}`;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");

    const configured =
      FORMSPREE_ENDPOINT && !FORMSPREE_ENDPOINT.includes("your-form-id");

    if (!configured) {
      mailtoFallback();
      setStatus("done");
      return;
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.target),
      });
      if (res.ok) {
        setStatus("done");
        setData(EMPTY);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="form-success">
        <div className="form-success-icon">✓</div>
        <h3>Request received — thank you!</h3>
        <p>
          A member of our team will reach out shortly to schedule your free,
          no-obligation inspection. Need us sooner?
        </p>
        <a href={BUSINESS.phoneHref} className="btn btn-primary">
          Call {BUSINESS.phone}
        </a>
      </div>
    );
  }

  return (
    <form
      className={`estimate-form ${compact ? "is-compact" : ""}`}
      onSubmit={onSubmit}
      noValidate
    >
      {/* Step indicator */}
      <div className="form-steps">
        <span className="form-step is-active">
          <span className="form-step-dot" /> Fill out the form
        </span>
        <span className="form-step">
          <span className="form-step-dot" /> Get your free estimate
        </span>
      </div>

      {/* Heading */}
      <div className="form-head">
        <h3 className="form-heading">{heading}</h3>
        <p className="form-lead">
          Tell us about your roof — we'll get you a{" "}
          <span className="form-lead-em">fast, no-pressure quote</span>.
        </p>
        <p className="form-lead-sub">
          It only takes a minute. We respond the same day.
        </p>
      </div>

      {/* Phone */}
      <div className="field">
        <label htmlFor="ef-phone">Phone *</label>
        <div className={`phone-input ${errors.phone ? "has-error" : ""}`}>
          <span className="phone-prefix">
            <span className="phone-flag" aria-hidden="true">
              🇺🇸
            </span>
            +1
          </span>
          <input
            id="ef-phone"
            name="phone"
            type="tel"
            value={data.phone}
            onChange={update}
            placeholder="(801) 555-0199"
            className="phone-control"
          />
        </div>
        {errors.phone && <span className="field-error">{errors.phone}</span>}
      </div>

      {/* Name */}
      <div className="field-row">
        <div className="field">
          <label htmlFor="ef-first">First name *</label>
          <input
            id="ef-first"
            name="firstName"
            type="text"
            value={data.firstName}
            onChange={update}
            placeholder="Jane"
            className={errors.firstName ? "has-error" : ""}
          />
          {errors.firstName && (
            <span className="field-error">{errors.firstName}</span>
          )}
        </div>
        <div className="field">
          <label htmlFor="ef-last">Last name *</label>
          <input
            id="ef-last"
            name="lastName"
            type="text"
            value={data.lastName}
            onChange={update}
            placeholder="Smith"
            className={errors.lastName ? "has-error" : ""}
          />
          {errors.lastName && (
            <span className="field-error">{errors.lastName}</span>
          )}
        </div>
      </div>

      {/* Email + Address */}
      <div className="field-row">
        <div className="field">
          <label htmlFor="ef-email">Email</label>
          <input
            id="ef-email"
            name="email"
            type="email"
            value={data.email}
            onChange={update}
            placeholder="you@email.com"
          />
        </div>
        <div className="field">
          <label htmlFor="ef-address">Property Address</label>
          <input
            id="ef-address"
            name="address"
            type="text"
            value={data.address}
            onChange={update}
            placeholder="Street, City"
          />
        </div>
      </div>

      {/* Service */}
      <div className="field">
        <label htmlFor="ef-service">What do you need? *</label>
        <select
          id="ef-service"
          name="service"
          value={data.service}
          onChange={update}
          className={errors.service ? "has-error" : ""}
        >
          <option value="">Select a service…</option>
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.service && (
          <span className="field-error">{errors.service}</span>
        )}
      </div>

      {/* Consent */}
      <label className={`form-consent ${errors.consent ? "has-error" : ""}`}>
        <input
          type="checkbox"
          name="consent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>
          By entering your information, you consent to be contacted about your
          roofing project in accordance with our{" "}
          <a href="/contact">Terms</a> &amp; <a href="/contact">Privacy Policy</a>.
        </span>
      </label>

      <button
        type="submit"
        className="btn btn-primary btn-block estimate-submit"
        disabled={status === "sending"}
      >
        <span>{status === "sending" ? "Sending…" : "Get My Free Estimate"}</span>
        <span className="estimate-submit-arrow" aria-hidden="true">
          →
        </span>
      </button>

      {status === "error" && (
        <p className="form-note form-note-error">
          Something went wrong. Please call us directly at{" "}
          <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>.
        </p>
      )}
      <p className="form-note">
        🔒 No spam, no pressure. We'll only use your info to schedule your
        inspection.
      </p>
    </form>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import { BUSINESS } from "../config";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <img src="/assets/images/logo.png" alt="Raptor Roofing" />
          <p>
            {BUSINESS.tagline}. A locally owned Utah roofing company restoring,
            remodeling, and protecting homes and businesses since {BUSINESS.foundedYear}.
          </p>
          <div className="footer-social">
            <a href={BUSINESS.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link to="/residential">Residential Roofing</Link></li>
            <li><Link to="/commercial">Commercial Roofing</Link></li>
            <li><Link to="/services">Permanent Lighting</Link></li>
            <li><Link to="/services">Metal Roofing</Link></li>
            <li><Link to="/services">Insurance Claims</Link></li>
            <li><Link to="/services">Financing</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/contact">Free Estimate</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Get In Touch</h4>
          <ul className="footer-contact">
            <li><a href={BUSINESS.phoneHref}>☎ {BUSINESS.phone}</a></li>
            <li><a href={`mailto:${BUSINESS.email}`}>✉ {BUSINESS.email}</a></li>
            <li>📍 {BUSINESS.address}</li>
            {BUSINESS.hours.map((h) => (
              <li key={h.label}>🕒 {h.label}: {h.value}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {year} {BUSINESS.name}. All rights reserved.</span>
          <span>Proudly serving {BUSINESS.addressShort} & the State of Utah.</span>
        </div>
      </div>
    </footer>
  );
}

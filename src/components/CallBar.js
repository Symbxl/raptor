import React from "react";
import { BUSINESS } from "../config";

// Sticky mobile action bar — always-visible call & estimate buttons.
export default function CallBar() {
  return (
    <div className="callbar">
      <a href={BUSINESS.phoneHref} className="callbar-btn callbar-call">
        ☎ Call Now
      </a>
      <a href={BUSINESS.smsHref} className="callbar-btn callbar-text">
        💬 Text Us
      </a>
      <a href="/contact" className="callbar-btn callbar-quote">
        Free Estimate
      </a>
    </div>
  );
}

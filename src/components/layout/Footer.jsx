import React from 'react';

export function Footer({ vendorCount = 12, anomalyCount = 6 }) {
  return (
    <footer className="footer">
      <div>© 2026 BidSleuth AI. Explainable Public Procurement Intelligence.</div>
      <div className="footer-right">
        <span>{vendorCount} Prime &amp; Tier-1 Vendors</span>
        <span style={{ color: '#3b3f52' }}>|</span>
        <span>{anomalyCount} Explainable Flags</span>
        <span style={{ color: '#3b3f52' }}>|</span>
        <span>OCDS v1.1 Verified</span>
      </div>
    </footer>
  );
}

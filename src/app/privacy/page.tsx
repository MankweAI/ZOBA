export const metadata = {
  title: "Privacy & POPIA Notice — ZOBA",
};

export default function PrivacyPage() {
  return (
    <div className="container prose-wrap">
      <span className="section-label">Legal · Privacy &amp; POPIA</span>
      <h1>Privacy Policy &amp; POPIA Notice</h1>
      <p className="prose-meta">Last updated: December 2026 · ZOBA (zoba.co.za)</p>

      <h2>1. Zero PMS Credentials or Guest PII</h2>
      <p>
        ZOBA monitors public Google Hotels rate telemetry alongside minimal B2B
        contact information supplied voluntarily by hotel General Managers,
        Owners, or Revenue Directors. We never request PMS passwords,
        booking-engine credentials, payment card storage, or guest personal
        information.
      </p>

      <h2>2. POPIA Confidentiality &amp; Purpose Limitation</h2>
      <p>
        In accordance with South Africa&apos;s Protection of Personal Information
        Act (POPIA), property contact records (such as GM and Reservations work
        emails), signed Letters of Authorization (LOAs), and cancelled test-booking
        voucher references are processed strictly to trace leaking wholesale
        suppliers, escalate OTA Partner-Offer opt-outs, file bedbank compliance
        takedowns, and deliver monthly parity scoreboards.
      </p>

      <h2>3. Retention &amp; Deletion</h2>
      <p>
        Property audit logs and authorization records are never sold, shared
        with competing hotels, or syndicated to unauthorized brokers. Prospective
        or active clients may request immediate deletion of all contact and
        audit records at any time via{" "}
        <a href="mailto:parity@zoba.co.za" style={{ color: "#fbbf24" }}>
          parity@zoba.co.za
        </a>
        .
      </p>
    </div>
  );
}

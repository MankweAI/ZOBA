"use client";

import { FormEvent, useState } from "react";

export function InquiryForm() {
  const [property, setProperty] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanProperty = property.trim();
    const cleanEmail = email.trim();

    if (cleanProperty.length < 2) {
      setError("Enter your property or hotel group name.");
      return;
    }

    const emailInput = event.currentTarget.querySelector<HTMLInputElement>(
      'input[name="workEmail"]'
    );
    if (!cleanEmail || !emailInput?.validity.valid) {
      setError("Enter a valid work email address.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          property: cleanProperty,
          email: cleanEmail,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        setError(
          payload?.error ||
            "Could not submit your request. Please email parity@zoba.co.za."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        "Network error submitting form. Please email parity@zoba.co.za directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const mailtoSubject = encodeURIComponent(
    `ZOBA free parity check: ${property.trim()}`
  );
  const mailtoBody = encodeURIComponent(
    `Property / hotel group: ${property.trim()}\nWork email: ${email.trim()}`
  );

  return (
    <div id="request-audit" className="inquiry-band">
      <div className="inquiry-copy">
        <h3>Request your free live parity check</h3>
        <p>
          Send your property details to receive a timestamped Google Hotels leak
          summary across upcoming stay dates—plus our 1-page Letter of
          Authorization if you want us to shut them down.
        </p>
      </div>

      <div className="inquiry-form-wrap">
        {submitted ? (
          <div className="inquiry-success" role="status">
            <div className="inquiry-success-title">
              Parity check logged for {property.trim()}
            </div>
            <p className="inquiry-success-body">
              We have recorded your request for <strong>{email.trim()}</strong>.
              We will reply with a timestamped Google Hotels leak summary and
              our 1-page LOA, or you can open an email draft directly below.
            </p>
            <div className="inquiry-success-actions">
              <a
                href={`mailto:parity@zoba.co.za?subject=${mailtoSubject}&body=${mailtoBody}`}
                className="btn-verify"
              >
                <span>Open email draft</span>
                <span aria-hidden="true" style={{ color: "#fbbf24" }}>
                  →
                </span>
              </a>
              <button
                type="button"
                className="inquiry-reset-btn"
                onClick={() => {
                  setSubmitted(false);
                  setProperty("");
                  setEmail("");
                  setError(null);
                }}
              >
                Submit another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="inquiry-form" noValidate>
            <div className="inquiry-row">
              <div>
                <label htmlFor="inquiry-property" className="input-label">
                  Property or hotel group
                </label>
                <input
                  id="inquiry-property"
                  name="property"
                  type="text"
                  value={property}
                  onChange={(e) => {
                    setProperty(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Franschhoek Manor Hotel"
                  autoComplete="organization"
                  required
                  className="text-input inquiry-input"
                />
              </div>

              <div>
                <label htmlFor="inquiry-email" className="input-label">
                  Your work email
                </label>
                <input
                  id="inquiry-email"
                  name="workEmail"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="name@hotel.co.za"
                  autoComplete="email"
                  required
                  className="text-input inquiry-input"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inquiry-submit-btn"
            >
              <span>
                {submitting ? "Sending request..." : "Request free parity check"}
              </span>
            </button>

            {error && (
              <div className="portal-error inquiry-error" role="alert">
                {error}
              </div>
            )}
          </form>
        )}
		
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_SECONDS = 15;
const QUERY = "Coastal Heritage Hotel Hermanus";

export function HeroActionsWithWalkthrough() {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    closeBtnRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === " ") {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== "BUTTON" && tag !== "A") {
          e.preventDefault();
          setPlaying((p) => !p);
        }
      }
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !playing) return;

    const tickMs = 50;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + tickMs / 1000;
        if (next >= TOTAL_SECONDS) {
          setPlaying(false);
          return TOTAL_SECONDS;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [open, playing]);

  function openWalkthrough() {
    setElapsed(0);
    setPlaying(true);
    setOpen(true);
  }

  function togglePlayPause() {
    if (elapsed >= TOTAL_SECONDS) {
      setElapsed(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  }

  // Timeline phases across 15s Cut 1:
  // 0.0 - 0.9s: cursor moves to Google search bar & clicks
  // 0.9 - 4.2s: types QUERY character by character
  // 4.2 - 4.8s: brief Enter / search load
  // 4.8 - 15.0s: real Google Hotels Prices view; cursor settles on Vio.com at 8.2s
  const typedCount =
    elapsed < 0.9
      ? 0
      : elapsed >= 4.2
        ? QUERY.length
        : Math.floor(((elapsed - 0.9) / (4.2 - 0.9)) * QUERY.length);
  const typedText = QUERY.slice(0, typedCount);
  const showCaret = elapsed >= 0.6 && elapsed < 4.5;
  const resultsVisible = elapsed >= 4.8;
  const showCallout1 = elapsed >= 1.2 && elapsed < 4.8;
  const hoverOfficial = elapsed >= 5.2 && elapsed < 8.2;
  const hoverVio = elapsed >= 8.2;

  const cursorPos = (() => {
    if (elapsed < 0.9) {
      return { left: "26%", top: "20%" };
    }
    if (elapsed < 4.8) {
      return { left: "44%", top: "16%" };
    }
    if (elapsed < 8.2) {
      return { left: "66%", top: "49%" };
    }
    return { left: "66%", top: "62%" };
  })();

  const captionText = !resultsVisible
    ? "A guest who already chose your property types your hotel name directly into Google."
    : !hoverVio
      ? "Google pins your Official site at the top (R 12,211/night — ~98% net margin retained)."
      : "Right underneath, Vio.com quotes -R 2,893/night (-23.7%) and Booking.com drops to match—costing ~R 7,400 net on a 2-night stay.";

  const secDisplay = `0:${Math.min(TOTAL_SECONDS, Math.floor(elapsed))
    .toString()
    .padStart(2, "0")}`;

  return (
    <>
      <div className="hero-actions">
        <a href="#request-audit" className="hero-btn-primary">
          <span>Request your free rate parity check</span>
        </a>
        <button
          type="button"
          onClick={openWalkthrough}
          className="hero-btn-secondary"
        >
          <span className="wt-play-dot" aria-hidden="true">
            ▶
          </span>
          <span>Watch 60-second walkthrough</span>
        </button>
      </div>

      {open && (
        <div
          className="wt-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            className="wt-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wt-modal-title"
          >
            <div className="wt-modal-header">
              <div>
                <span className="wt-modal-kicker">
                  Cut 01 · 0:00–0:15 · Live Search Experience
                </span>
                <h2 id="wt-modal-title" className="wt-modal-title">
                  The Branded Search Ambush
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setOpen(false)}
                className="wt-modal-close"
                aria-label="Close walkthrough"
              >
                ×
              </button>
            </div>

            <div className="wt-stage-viewport">
              <div className="g-browser">
                {/* Browser Top Chrome */}
                <div className="g-chrome-bar">
                  <div className="g-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="g-address">google.com/travel/search</div>
                </div>

                {/* Simulated Google Search & Prices Screen */}
                <div className="g-page">
                  <div className="g-search-row">
                    <div className="g-wordmark" aria-hidden="true">
                      <span className="g-b">G</span>
                      <span className="g-r">o</span>
                      <span className="g-y">o</span>
                      <span className="g-b">g</span>
                      <span className="g-g">l</span>
                      <span className="g-r">e</span>
                    </div>

                    <div
                      className={`g-search-box${
                        elapsed >= 0.7 && elapsed < 4.5 ? " is-focused" : ""
                      }`}
                    >
                      <span className="g-search-text">
                        {typedText || (
                          <span className="g-placeholder">Search Google</span>
                        )}
                        {showCaret && <span className="g-caret" />}
                      </span>
                      <span className="g-lens" aria-hidden="true">
                        ⌕
                      </span>
                    </div>
                  </div>

                  {!resultsVisible ? (
                    <div className="g-empty-state">
                      {elapsed >= 4.2 ? (
                        <div className="g-loading-line" />
                      ) : showCallout1 ? (
                        <span className="g-inline-pill" key="pill-1">
                          Direct brand search
                        </span>
                      ) : (
                        <div className="g-hint">
                          Jan 12 – Jan 14 · 2 adults · ZAR
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="g-results">
                      <div className="g-hotel-head">
                        <div className="g-hotel-name">
                          Coastal Heritage Hotel
                        </div>
                        <div className="g-dates-pill">
                          Tue, 12 Jan – Thu, 14 Jan · 2 adults
                        </div>
                      </div>

                      <div className="g-tabs" aria-hidden="true">
                        <span>Overview</span>
                        <span className="is-active">Prices</span>
                        <span>Reviews</span>
                        <span>Photos</span>
                        <span>About</span>
                      </div>

                      <div className="g-options-label">All options</div>

                      <div className="g-options-card">
                        <div
                          className={`g-option-row${
                            hoverOfficial ? " is-hovered-direct" : ""
                          }`}
                        >
                          <div className="g-option-left">
                            <div className="g-provider">
                              <span className="g-ico g-ico-hotel" />
                              <span>Coastal Heritage Hotel</span>
                              <span className="g-official-badge">
                                Official site
                              </span>
                            </div>
                            <div className="g-terms">
                              Free cancellation until 9 Jan · Breakfast included
                            </div>
                          </div>
                          <div className="g-option-right">
                            {hoverOfficial && (
                              <span className="g-delta-pill is-direct">
                                Direct BAR
                              </span>
                            )}
                            <span className="g-price">R 12,211</span>
                            <span className="g-visit-btn">Visit site</span>
                          </div>
                        </div>

                        <div
                          className={`g-option-row${
                            hoverVio ? " is-hovered-leak" : ""
                          }`}
                        >
                          <div className="g-option-left">
                            <div className="g-provider">
                              <span className="g-ico g-ico-vio" />
                              <span>Vio.com</span>
                            </div>
                            <div className="g-terms">
                              Free cancellation until 9 Jan · Breakfast included
                            </div>
                          </div>
                          <div className="g-option-right">
                            {hoverVio && (
                              <span className="g-delta-pill is-leak">
                                -R 2,893 (-23.7%)
                              </span>
                            )}
                            <span
                              className={`g-price${
                                hoverVio ? " is-leak-price" : ""
                              }`}
                            >
                              R 9,318
                            </span>
                            <span className="g-visit-btn">Visit site</span>
                          </div>
                        </div>

                        <div
                          className={`g-option-row${
                            hoverVio ? " is-hovered-ota" : ""
                          }`}
                        >
                          <div className="g-option-left">
                            <div className="g-provider">
                              <span className="g-ico g-ico-booking" />
                              <span>Booking.com</span>
                            </div>
                            <div className="g-terms">
                              Free cancellation until 9 Jan · Breakfast included
                            </div>
                          </div>
                          <div className="g-option-right">
                            {hoverVio && (
                              <span className="g-delta-pill is-ota">
                                Matches leak
                              </span>
                            )}
                            <span
                              className={`g-price${
                                hoverVio ? " is-leak-price" : ""
                              }`}
                            >
                              R 9,868
                            </span>
                            <span className="g-visit-btn">Visit site</span>
                          </div>
                        </div>

                        <div className="g-option-row">
                          <div className="g-option-left">
                            <div className="g-provider">
                              <span className="g-ico g-ico-expedia" />
                              <span>Expedia.com</span>
                            </div>
                            <div className="g-terms">
                              Free cancellation until 9 Jan
                            </div>
                          </div>
                          <div className="g-option-right">
                            <span className="g-price">R 10,045</span>
                            <span className="g-visit-btn">Visit site</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Animated Pointer Cursor */}
                  <svg
                    viewBox="0 0 24 24"
                    className="g-cursor"
                    style={{ left: cursorPos.left, top: cursorPos.top }}
                    aria-hidden="true"
                  >
                    <path
                      d="M5 3L19 12L12 13.5L9 20L5 3Z"
                      fill="#111827"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="wt-caption-bar">
              <div className="wt-caption-kicker">Cut 01 · Real Search View</div>
              <p className="wt-caption-text">{captionText}</p>
            </div>

            <div className="wt-progress-track" aria-hidden="true">
              <div
                className="wt-progress-fill"
                style={{ width: `${(elapsed / TOTAL_SECONDS) * 100}%` }}
              />
            </div>

            <div className="wt-controls-row">
              <div className="wt-controls-left">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  className="wt-ctrl-btn"
                >
                  {elapsed >= TOTAL_SECONDS
                    ? "Replay"
                    : playing
                      ? "Pause"
                      : "Play"}
                </button>
                <span className="wt-clock">{secDisplay} / 0:15</span>
              </div>

              <a
                href="#request-audit"
                onClick={() => setOpen(false)}
                className="wt-modal-cta"
              >
                Request parity check →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

interface WalkthroughStage {
  id: string;
  num: string;
  tag: string;
  heading: string;
  explanation: string;
  image: string;
  alt: string;
}

const WALKTHROUGH_STAGES: WalkthroughStage[] = [
  {
    id: "stage-1",
    num: "01",
    tag: "Daily parity radar",
    heading: "Spot live undercuts on Google Hotels",
    explanation:
      "We scan 10 rolling check-in windows daily—covering near-term weekends and 30 to 90 day peak dates—comparing your official direct website rate side-by-side against every OTA and metasearch bidder.",
    image: "/captures/stage1-parity-radar.png",
    alt: "Close-up of a matte-black laptop screen displaying a Google Hotels rate comparison for a 5-star South African coastal hotel, showing Official Site at R 12,211/night undercut by Vio.com at R 9,318/night (-23.7%) and Booking.com at R 9,868/night (-19.2%).",
  },
  {
    id: "stage-2",
    num: "02",
    tag: "Term verification",
    heading: "Filter out false positives before acting",
    explanation:
      "Not every cheaper listing is a real breach. Our checks enforce strict apples-to-apples matching on tax-inclusive ZAR totals, room occupancy, free-cancellation cutoffs, and breakfast inclusions—escalating only verified undercuts of 8% or R500+ per night.",
    image: "/captures/stage2-term-match.png",
    alt: "Structured rate-parity verification worksheet matching 2 Adults, Jan 12–14, ZAR VAT-inclusive totals, Free cancellation, and Free breakfast, highlighting Vio.com (-R 2,893 / -23.7%) as Verified Breach while skipping a Non-Refundable mismatch.",
  },
  {
    id: "stage-3",
    num: "03",
    tag: "Wholesaler trace",
    heading: "Unmask the leaking wholesale bedbank",
    explanation:
      "For contracted OTAs like Booking.com or Expedia, we escalate Partner-Offer opt-outs directly under your LOA. For uncontracted rogue sites like Vio.com, we send your reservations desk a one-click refundable test-booking link to extract the exact supplier voucher reference.",
    image: "/captures/stage3-wholesaler-trace.png",
    alt: "Printed Wholesale Voucher Trace sheet (Case #ZB-409) on a dark wooden desk beside a pen and yellow highlighter, showing Vio.com unmasked to Hotelbeds Ref #HB-88412 over a signed Letter of Authorization.",
  },
  {
    id: "stage-4",
    num: "04",
    tag: "Compliance closure",
    heading: "Shut down the leak and verify removal",
    explanation:
      "We file the breach dossier with the bedbank’s parity compliance desk or OTA market manager, follow up every 48 to 72 hours until resolved, and re-scan Google Hotels to confirm your direct rate holds clean parity.",
    image: "/captures/stage4-takedown-closed.png",
    alt: "Post-takedown verification log showing Vio.com status changed to Removed, Official Site restored as lowest rate on Google Hotels at R 12,211/night, and estimated monthly direct margin protected.",
  },
];

export function WalkthroughViewer() {
  const total = WALKTHROUGH_STAGES.length;

  return (
    <div className="trace-stages">
      {WALKTHROUGH_STAGES.map((stage, idx) => (
        <article key={stage.id} className="trace-stage-row">
          <div className="trace-stage-copy">
            <div className="trace-stage-tag">
              <span className="trace-stage-counter">
                Stage {idx + 1}/{total}
              </span>
              <span className="trace-stage-sub">{stage.tag}</span>
            </div>
            <h3 className="trace-heading">{stage.heading}</h3>
            <p className="trace-prose">{stage.explanation}</p>
          </div>

          <div className="trace-stage-media">
            <img src={stage.image} alt={stage.alt} />
          </div>
        </article>
      ))}
    </div>
  );
}

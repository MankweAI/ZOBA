import { WalkthroughViewer } from "@/components/WalkthroughViewer";
import { InquiryForm } from "@/components/InquiryForm";

const POSITIONING_CARDS = [
  {
    title: "Zero logins or site changes",
    body: "We never ask for PMS passwords, booking-engine access, or website scripts. Everything starts from public Google data and runs under a simple 1-page Letter of Authorization.",
  },
  {
    title: "Free live leak check first",
    body: "Before you pay a cent, we audit your property across upcoming stay windows and send timestamped, apples-to-apples proof—matched on exact dates, cancellation policy, and breakfast terms.",
  },
  {
    title: "Done-for-you takedowns",
    body: "No daily alert spreadsheets creating homework for your team. We unmask the leaking wholesale source, file and chase every OTA or bedbank takedown until verified closed, and send one monthly summary.",
  },
];

const BLIND_SPOT_COLS = [
  {
    title: "Wholesale discounts escape to aggregators",
    body: "Contracted net and package rates move through B2B bedbanks like Hotelbeds and WebBeds. When a sub-agent leaks those discounts onto price aggregators like Vio.com or ZenHotels, nobody at your front desk gets notified.",
  },
  {
    title: "Your partner OTAs silently demote you",
    body: "Booking.com and Expedia crawl Google continuously. When a price aggregator undercuts your website, your partner OTAs either activate Partner Offers to match the leak or push your property down in discovery results.",
  },
  {
    title: "Peak-season rate hikes widen the gap",
    body: "Dynamic summer and safari BAR increases outpace static wholesale rates signed months earlier—handing price aggregators a 20% to 35% public discount against your own website overnight.",
  },
];

const DELIVERABLE_ITEMS = [
  {
    num: "01 · Sample dossier",
    title: "Inspect the one-page breach sheet",
    body: "Review the sample output showing how live Google gaps, matched cancellation and meal terms, and recommended takedown paths are compiled.",
  },
  {
    num: "02 · 24-hour check",
    title: "Scan 10 upcoming stay windows",
    body: "Send your property name and work email. We check near-term weekends and peak dates across the next 90 days—zero PMS logins or bank details required.",
  },
  {
    num: "03 · Managed execution",
    title: "Shut down leaks without new software",
    body: "Approve our one-page LOA to let ZOBA handle OTA Partner-Offer opt-outs, bedbank voucher traces, compliance chasing, and monthly executive reporting.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Do you need PMS logins or booking-engine access?",
    answer:
      "No. Everything starts from public Google rate telemetry and runs under a simple 1-page Letter of Authorization (LOA). Zero PMS passwords, website scripts, or operational changes.",
  },
  {
    question: "Do we have to change our website rates or switch systems?",
    answer:
      "No. Your direct booking flow, pricing, and partner contracts stay untouched. ZOBA only cuts off leaked B2B wholesale feeds feeding zero-value price aggregators and Partner-Offer overrides undercutting your direct rate.",
  },
  {
    question: "How do you stop price aggregators like Vio.com or ZenHotels?",
    answer:
      "Aggregators bring zero new demand—they simply intercept guests already searching your hotel by name. We match exact booking terms, extract the supplier voucher via a quick refundable test booking with your reservations desk, and enforce package-only compliance with the leaking bedbank.",
  },
  {
    question: "Which properties qualify for a ZOBA parity check?",
    answer:
      "Independent 4★ and 5★ South African hotels, Cape Winelands estates, coastal boutique resorts, and luxury safari lodges with ADRs of R3,500+/night—either single properties or multi-property collections.",
  },
];

export default function HomePage() {
  return (
    <>
      <section id="overview" className="hero">
        <div className="hero-backdrop" aria-hidden="true">
          <img
            src="/hero-zoba-hotel.jpg"
            alt=""
            className="hero-backdrop-img"
            fetchPriority="high"
          />
          <div className="hero-grid-plane" />
          <div className="hero-backdrop-scrim" />
        </div>

        <div className="container hero-content">
          <div className="hero-left">
            <h1 className="hero-title">
			  Your wholesale rates leaked.
              <span className="hero-title-accent">
                Your discounts are public.
              </span>
            </h1>

            <p className="hero-subtitle">
              Price aggregators intercept your guests with leaked wholesale
              rates. We trace and close the leaks.
            </p>

            <div className="hero-actions">
              <a href="#request-audit" className="hero-btn-primary">
                <span>Request your free rate parity check</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="positioning"
        className="section section-contrast-break"
        aria-label="How ZOBA works"
      >
        <div className="section-backdrop" aria-hidden="true">
          <img
            src="/positioning-obsidian-grid.png"
            alt=""
            className="contrast-backdrop-img"
            loading="lazy"
          />
          <div className="contrast-backdrop-scrim" />
        </div>

        <div className="contrast-break-wrap">
          <h2 className="contrast-statement">
            Keep your partners. Close the leak.{" "}
            <span className="contrast-statement-accent">
              Protect your rates.
            </span>
          </h2>

          <div className="contrast-cards">
            {POSITIONING_CARDS.map((card) => (
              <article key={card.title} className="contrast-card">
                <h3 className="contrast-card-title">{card.title}</h3>
                <p className="contrast-card-body">{card.body}</p>
              </article>
            ))}
          </div>

          <p className="contrast-qualify">
            Built for independent 4★ and 5★ South African hotels, wine estates,
            and luxury lodges with ADRs of R3,500+/night.
          </p>
        </div>
      </section>

      <section
        id="blindspot"
        className="section section-editorial section-editorial-backdrop"
      >
        <div className="section-backdrop" aria-hidden="true">
          <img
            src="/blindspot-glass-bg.png"
            alt=""
            className="section-backdrop-img"
            loading="lazy"
          />
          <div className="section-backdrop-scrim" />
        </div>

        <div className="container section-foreground">
          <span className="section-label">The blind spot</span>
          <h2 className="section-title">
            Your reservations team is blind to the leaks
          </h2>
          <p className="section-lead">
            Your team checks direct availability and contracted OTA extranets,
            not the leaked wholesale discounts price aggregators are quoting
            next to your name on Google.
          </p>

          <div className="editorial-cols">
            {BLIND_SPOT_COLS.map((col) => (
              <article key={col.title} className="editorial-col">
                <h3 className="editorial-title">{col.title}</h3>
                <p className="editorial-body">{col.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="walkthrough" className="section section-trace">
        <div className="container">
          <span className="section-label">Takedown walkthrough</span>
          <h2 className="section-title">
            From live Google leaks to verified closure
          </h2>
          <p className="section-lead">
            Everything runs from public rate telemetry and a one-page Letter of
            Authorization. Zero PMS logins, zero website changes, and zero
            daily alert spam.
          </p>

          <WalkthroughViewer />
        </div>
      </section>

      <section id="dossier" className="section section-deliverable">
        <div className="container">
          <span className="section-label">Breach dossier</span>
          <h2 className="section-title">Start with a free live parity check</h2>
          <p className="section-lead">
            See active OTA undercuts, verified apples-to-apples rate gaps, and
            your estimated direct margin leak in one clear breach sheet before
            committing to anything.
          </p>

          <div className="deliverable-split">
            <div className="deliverable-specs">
              {DELIVERABLE_ITEMS.map((item) => (
                <div key={item.num} className="deliverable-spec">
                  <div className="editorial-step">{item.num}</div>
                  <h3 className="editorial-title">{item.title}</h3>
                  <p className="editorial-body">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="trace-stage-media">
              <img
                src="/captures/dossier-parity-pack.png"
                alt="Standalone one-page ZOBA Breach dossier sheet for Coastal Heritage Hotel · Hermanus (42 Suites) showing Vio.com (-23.7% / R 9,318/night) bedbank trace, Booking.com (-19.2% / R 9,868/night) Partner Offer opt-out, and R 46,280.00/mo estimated direct margin protected."
              />
            </div>
          </div>

          <InquiryForm />
        </div>
      </section>

      <section id="faq" className="section section-editorial">
        <div className="container">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">
            Common questions from South African hoteliers
          </h2>

          <div className="faq-grid">
            {FAQ_ITEMS.map((item) => (
              <div key={item.question} className="faq-item">
                <h3 className="faq-q">{item.question}</h3>
                <p className="faq-a">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

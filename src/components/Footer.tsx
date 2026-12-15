import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">
              <BrandMark />
            </div>
            <p className="footer-sub">
              OTA rate-parity protection and managed wholesale takedowns for
              independent South African hotels and luxury lodges.
            </p>
			  <p className="footer-sub"> Contact{" "}
              <a href="mailto:parity@zoba.co.za" style={{ color: "#fbbf24" }}>
                parity@zoba.co.za
              </a>
              .
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer">
            <Link href="/#blindspot">The blind spot</Link>
            <Link href="/#walkthrough">Walkthrough</Link>
            <Link href="/#dossier">Breach dossier</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/privacy">Privacy &amp; POPIA</Link>
            <Link href="/terms">Engagement terms</Link>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© {year} ZOBA · South Africa · All rights reserved</span>
          <span>zoba.co.za</span>
        </div>
      </div>
    </footer>
  );
}

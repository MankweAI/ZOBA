import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

export function Navbar() {
  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <Link href="/" aria-label="ZOBA Home">
          <BrandMark />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          <Link href="/#blindspot" className="nav-link">
            The blind spot
          </Link>
          <Link href="/#walkthrough" className="nav-link">
            Walkthrough
          </Link>
          <Link href="/#dossier" className="nav-link">
            Breach dossier
          </Link>
          <Link href="/#faq" className="nav-link">
            FAQ
          </Link>
        </nav>

        <Link href="/#request-audit" className="nav-portal-btn">
          <span>Request free parity check</span>
        </Link>
      </div>
    </header>
  );
}

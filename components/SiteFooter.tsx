import Link from "next/link";
import { Mail } from "lucide-react";
import { CONTACT_EMAIL, NAV } from "@/lib/site";
import BrandMark from "./BrandMark";

export default function SiteFooter() {
  return <footer className="footer">
    <div className="footer-main">
      <div><BrandMark light/><p>Squeeze the goodness.<br/>Keep the good going.</p></div>
      <nav aria-label="Footer navigation">{[...NAV, { href: "/contact", label: "Contact" }].map(n => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
      <div className="footer-contact"><span>Project and brand enquiries</span><a href={`mailto:${CONTACT_EMAIL}?subject=CANERUSH%20enquiry`}><Mail size={16}/> {CONTACT_EMAIL}</a></div>
    </div>
    <p className="footer-note">CANERUSH is a brand concept and is not on sale. Recipe, sourcing, processing and packaging details are design intentions until they are confirmed.</p>
    <div className="footer-bottom"><span>© 2026 CANERUSH brand concept</span><span>A digital brand experience by <a href="https://sunpartechnologies.vercel.app/" target="_blank" rel="noreferrer">SunPar Technologies ↗</a></span></div>
  </footer>;
}

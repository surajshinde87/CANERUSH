"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import BrandMark from "./BrandMark";
import { getLenis } from "./SmoothScroll";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => { setOpen(false); setHidden(false); }, [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Ignore tiny movements so the bar doesn't flicker.
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 300);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.classList.add("menu-open");
    const wide = window.matchMedia("(min-width: 1025px)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { close(); toggle.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      lenis?.start();
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  const current = (href: string) => (pathname === href ? "page" as const : undefined);
  return <header className="site-header" data-scrolled={scrolled || undefined} data-hidden={(hidden && !open) || undefined} data-open={open || undefined}>
    <nav className="nav" aria-label="Main navigation">
      <BrandMark/>
      <div className="nav-links">{NAV.map(n => <Link key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</Link>)}</div>
      <Link className="nav-cta" href="/contact" aria-current={current("/contact")}>Let&apos;s talk <ArrowUpRight size={15}/></Link>
      <button ref={toggle} className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X/> : <Menu/>}</button>
    </nav>
    <div className="mobile-menu" id="mobile-navigation" inert={!open}>
      {[...NAV, { href: "/contact", label: "Contact" }].map((n, i) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={current(n.href)} style={{ "--i": i } as React.CSSProperties}>{n.label}</Link>)}
    </div>
  </header>;
}

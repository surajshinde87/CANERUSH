"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X, Instagram } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandMark from "./BrandMark";
import Bottle from "./Bottle";
import CaneStalk from "./CaneStalk";

export default function Site() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      gsap.from(".hero-kicker,.hero-title .line > span,.hero-copy,.hero-cta", { y: 38, opacity: 0, duration: 1, stagger: .12, ease: "power4.out", delay: .15 });
      gsap.from(".hero-bottle", { y: 100, rotate: 18, scale: .78, opacity: 0, duration: 1.35, ease: "power4.out", delay: .25 });
      gsap.to(".hero-cane-left", { y: -65, rotate: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      gsap.to(".hero-cane-right", { y: 85, rotate: 36, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      gsap.from(".manifesto-title span", { yPercent: 110, opacity: 0, stagger: .12, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".manifesto", start: "top 65%" } });
      gsap.from(".manifesto-aside,.manifesto-stats > div", { y: 35, opacity: 0, stagger: .12, duration: .8, scrollTrigger: { trigger: ".manifesto", start: "top 60%" } });
      const stage = gsap.timeline({ scrollTrigger: { trigger: ".product-stage", start: "top top", end: "+=160%", scrub: 1, pin: true } });
      stage.fromTo(".stage-bottle", { x: "32vw", rotate: 16, scale: .72 }, { x: 0, rotate: -7, scale: 1, ease: "power2.inOut" }, 0)
        .fromTo(".stage-orbit", { scale: .45, opacity: 0, rotate: -25 }, { scale: 1, opacity: 1, rotate: 18 }, 0)
        .fromTo(".stage-copy-one", { x: -55, opacity: 0 }, { x: 0, opacity: 1 }, .12)
        .to(".stage-copy-one", { x: -35, opacity: 0 }, .52)
        .fromTo(".stage-copy-two", { x: 55, opacity: 0 }, { x: 0, opacity: 1 }, .58)
        .to(".stage-bottle", { rotate: 8, y: -18, scale: .95 }, .72);
      gsap.from(".process-card", { y: 70, opacity: 0, stagger: .16, duration: .9, scrollTrigger: { trigger: ".process-grid", start: "top 80%" } });
      gsap.from(".final-word", { scale: .8, opacity: 0, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".final-cta", start: "top 75%" } });
      gsap.to(".ticker-track", { xPercent: -35, ease: "none", scrollTrigger: { trigger: ".ticker", start: "top bottom", end: "bottom top", scrub: 1 } });
    }, root);
    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return <main ref={root}>
    <header className="nav-wrap"><nav className="nav"><BrandMark/><div className="nav-links"><a href="#story">OUR STORY</a><a href="#process">THE GOOD STUFF</a><a href="#product">THE BOTTLE</a></div><a className="nav-cta" href="#contact">LET&apos;S TALK <ArrowUpRight size={15}/></a><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></nav>
      {menuOpen && <div className="mobile-menu"><a onClick={closeMenu} href="#story">OUR STORY</a><a onClick={closeMenu} href="#process">THE GOOD STUFF</a><a onClick={closeMenu} href="#product">THE BOTTLE</a><a onClick={closeMenu} href="#contact">CONTACT</a></div>}
    </header>
    <section className="hero" id="home"><div className="hero-grain"/><div className="hero-topline"><span>FRESHLY PRESSED. ALWAYS REAL.</span><span>EST. WITH A LITTLE EXTRA RUSH ↗</span></div>
      <CaneStalk className="hero-cane hero-cane-left"/><CaneStalk className="hero-cane hero-cane-right"/>
      <div className="hero-content"><p className="hero-kicker"><span className="dot"/> INTRODUCING A FRESH KIND OF ENERGY</p><h1 className="hero-title"><span className="line"><span>SWEET BY</span></span><span className="line line-outline"><span>NATURE.</span></span><span className="line"><span>FRESH BY</span></span><span className="line line-outline"><span>RUSH.</span></span></h1><p className="hero-copy">Meet the good side of sweet.<br/>Real sugarcane. A whole new feeling.</p><a className="round-cta hero-cta" href="#story">DISCOVER THE RUSH <ArrowUpRight size={17}/></a></div>
      <div className="hero-product"><div className="hero-product-shadow"/><div className="hero-bottle"><Bottle/></div><div className="hero-sticker">100%<small>GOOD<br/>MOOD</small></div></div>
      <div className="hero-bottom"><span>01 — THE INTRODUCTION</span><span>SCROLL TO FEEL THE FRESHNESS <ArrowDown size={14}/></span><span>250 ML / PURE CANE</span></div>
    </section>
    <section className="manifesto" id="story"><div className="manifesto-top"><span>THE CANERUSH WAY</span><span>02 / A LITTLE ABOUT US</span></div><div className="manifesto-inner"><p className="eyebrow">NOT YOUR EVERYDAY SWEET THING.</p><h2 className="manifesto-title"><span>ROOTED IN</span><span className="lime-word">NATURE.</span><span>MADE FOR</span><span className="lime-word">THE RUSH.</span></h2><div className="manifesto-aside"><p>We believe the best kind of refreshment starts with something real. So we put sugarcane in the spotlight — celebrating its naturally sunny sweetness with a fresh, modern point of view.</p><a className="text-link" href="#process">GET TO KNOW THE GOOD STUFF <ArrowUpRight size={15}/></a></div></div><div className="manifesto-stats"><div><strong>01</strong><span>ONE ROOTED INGREDIENT</span></div><div><strong>100<span>%</span></strong><span>CAN-DO ATTITUDE</span></div><div><strong>∞</strong><span>WAYS TO FEEL FRESH</span></div></div><CaneStalk className="manifesto-cane"/></section>
    <section className="product-stage" id="product"><div className="stage-top"><span>03 / THE MAIN CHARACTER</span><span>MEET YOUR NEW PLUS-ONE</span></div><div className="stage-orbit"/><div className="stage-product"><div className="stage-bottle"><Bottle/></div><div className="stage-shadow"/></div><div className="stage-copy stage-copy-one"><p className="eyebrow">A LITTLE BOTTLE OF BRIGHT</p><h2>THE GOOD<br/><em>STUFF.</em></h2><p>Big cane energy, bottled for wherever the day takes you.</p><span className="stage-number">01 / ORIGINAL</span></div><div className="stage-copy stage-copy-two"><p className="eyebrow">SIMPLE LOOKS GOOD ON YOU</p><h2>KEEP IT<br/><em>REAL.</em></h2><p>One hero ingredient. A fresh perspective. Nothing to hide.</p><span className="stage-number">250 ML / CANERUSH</span></div><div className="stage-foot"><span>DESIGNED TO STAND OUT.</span><span>MADE TO MOVE WITH YOU.</span></div></section>
    <section className="ticker"><div className="ticker-track"><span>PURE CANE ENERGY ✳ FRESH FEELING ✳ GOODNESS ON THE GO ✳　</span><span>PURE CANE ENERGY ✳ FRESH FEELING ✳ GOODNESS ON THE GO ✳</span></div></section>
    <section className="process" id="process"><div className="process-head"><div><p className="eyebrow">04 / THE GOOD STUFF</p><h2>FROM THE<br/><em>GROUND UP.</em></h2></div><p>Good things have good beginnings. Get a little closer to the ingredient that started it all.</p></div><div className="process-grid">
      <article className="process-card process-farm"><div className="process-visual farm-visual"><div className="sun-disc"/><CaneStalk className="farm-cane one"/><CaneStalk className="farm-cane two"/><CaneStalk className="farm-cane three"/><span className="visual-caption">GROWN WITH NATURE</span></div><div className="process-meta"><span>01 / THE ROOTS</span><ArrowUpRight size={18}/></div><h3>GOODNESS<br/>GROWS HERE.</h3><p>It all starts with sugarcane — a humble ingredient with a naturally bright side.</p></article>
      <article className="process-card process-press"><div className="process-visual press-visual"><div className="press-machine"><div className="machine-top"/><div className="roller roller-a"/><div className="roller roller-b"/><div className="machine-legs"/></div><div className="press-cane-line"/><span className="visual-caption">THE PRESSING MOMENT</span></div><div className="process-meta"><span>02 / THE PRESS</span><ArrowUpRight size={18}/></div><h3>THE SWEET<br/>SPOT.</h3><p>Our visual story follows the cane from its natural beginnings to the moment it becomes refreshment.</p></article>
      <article className="process-card process-bottle"><div className="process-visual bottle-visual"><Bottle small/><span className="visual-caption">READY FOR YOUR DAY</span></div><div className="process-meta"><span>03 / THE POUR</span><ArrowUpRight size={18}/></div><h3>FRESHNESS,<br/>SEALED IN.</h3><p>A bold little bottle with one big job: bring a fresh moment to your day.</p></article>
    </div><p className="process-note">Brand concept imagery. Product formulation, sourcing and packaging specifications to be confirmed.</p></section>
    <section className="final-cta" id="contact"><div className="final-top"><span>05 / YOUR NEXT FAVOURITE THING</span><span>GOOD DAYS START HERE</span></div><p className="eyebrow">READY WHEN YOU ARE.</p><h2 className="final-word">FEEL THE<br/><span>FRESHNESS.</span></h2><div className="final-bottom"><p>One little bottle.<br/>A whole lot of good energy.</p><a href="mailto:hello@canerush.example" className="final-button">LET&apos;S MAKE IT FRESH <ArrowUpRight size={18}/></a></div><div className="final-cane-mark">✳</div></section>
    <footer className="footer"><div className="footer-main"><BrandMark light/><p>SQUEEZE THE GOODNESS.<br/>KEEP THE GOOD GOING.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© 2026 CANERUSH. BRAND CONCEPT.</span><span>MADE WITH A LITTLE EXTRA RUSH.</span><span className="footer-social"><Instagram size={14}/> FOLLOW THE FRESHNESS</span></div><div className="credit">A DIGITAL BRAND EXPERIENCE BY <strong>SUNPAR TECHNOLOGIES</strong></div></footer>
  </main>;
}
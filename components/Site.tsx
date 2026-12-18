"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X, Instagram, Linkedin, Mail } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandMark from "./BrandMark";
import Bottle from "./Bottle";
import CaneStalk from "./CaneStalk";

const CONTACT_EMAIL = "sunpartechnologies@gmail.com";

export default function Site() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.to(".ambient-orb.orb-a", { x: 42, y: -34, scale: 1.18, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".ambient-orb.orb-b", { x: -35, y: 26, scale: .86, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.from(".hero-kicker,.hero-title .line > span,.hero-copy,.hero-cta", { y: 38, opacity: 0, duration: 1, stagger: .12, ease: "power4.out", delay: .15 });
      gsap.fromTo(".hero-bottle", { y: 38, rotate: 12, scale: .92 }, { y: 0, rotate: 7, scale: 1, duration: 1.2, ease: "power4.out", delay: .2, clearProps: "transform" });
      gsap.to(".hero-cane-left", { y: -65, rotate: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      gsap.to(".hero-cane-right", { y: 85, rotate: 36, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      gsap.from(".manifesto-title span", { yPercent: 110, opacity: 0, stagger: .12, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".manifesto", start: "top 65%" } });
      gsap.from(".manifesto-aside,.manifesto-stats > div", { y: 35, opacity: 0, stagger: .12, duration: .8, scrollTrigger: { trigger: ".manifesto", start: "top 60%" } });

      gsap.to(".stage-orbit", { rotation: 360, ease: "none", scrollTrigger: { trigger: ".product-stage", start: "top top", end: "+=260%", scrub: 1 } });
      gsap.from(".process-visual", { scale: .94, opacity: 0, stagger: .12, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ".process-grid", start: "top 85%" } });

      const stage = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: ".product-stage", start: "top top", end: "+=190%", scrub: 1, pin: true, anticipatePin: 1 }
      });
      stage
        .fromTo(".stage-bottle", { x: "34vw", y: 30, rotate: 15, scale: .78, opacity: 0 }, { x: 0, y: 0, rotate: -4, scale: 1, opacity: 1, duration: .2 }, 0)
        .fromTo(".stage-glass-glint", { opacity: 0, x: -35 }, { opacity: 1, x: 0, duration: .12 }, .08)
        .fromTo(".stage-copy-one", { x: -35, opacity: 0 }, { x: 0, opacity: 1, duration: .12 }, .08)
        .to(".stage-copy-one", { x: -25, opacity: 0, duration: .1 }, .62)
        .fromTo(".stage-copy-two", { x: 35, opacity: 0 }, { x: 0, opacity: 1, duration: .12 }, .66)
        .fromTo(".stage-cane-left", { x: "-28vw", rotate: -38, opacity: 0 }, { x: 0, rotate: -17, opacity: 1, duration: .16 }, .23)
        .fromTo(".stage-cane-right", { x: "28vw", rotate: 38, opacity: 0 }, { x: 0, rotate: 18, opacity: 1, duration: .16 }, .27)
        .fromTo(".stage-press", { y: -45, scale: .75, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .15 }, .42)
        .fromTo(".stage-droplet", { y: -28, scale: .3, opacity: 0 }, { y: 24, scale: 1, opacity: 1, stagger: .025, duration: .12 }, .51)
        .to(".stage-cane-left,.stage-cane-right", { x: 0, scale: .82, rotate: 0, duration: .1 }, .58)
        .fromTo(".stage-juice-stream", { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, transformOrigin: "top center", duration: .1 }, .67)
        .to(".stage-liquid", { scaleY: 1, duration: .2, ease: "power1.inOut" }, .7)
        .to(".stage-liquid-wave", { x: 14, duration: .12, yoyo: true, repeat: 1, ease: "sine.inOut" }, .82)
        .fromTo(".stage-label", { y: 16, rotate: -7, opacity: 0, scale: .92 }, { y: 0, rotate: -2, opacity: 1, scale: 1, duration: .12 }, .88)
        .fromTo(".stage-cap", { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: .1 }, .91)
        .to(".stage-glass-glint", { opacity: .75, duration: .08 }, .94)
        .to(".stage-juice-stream", { opacity: 0, duration: .06 }, .94);

      gsap.from(".process-card", { y: 55, opacity: 0, stagger: .12, duration: .8, scrollTrigger: { trigger: ".process-grid", start: "top 82%" } });
      gsap.from(".final-word", { scale: .8, opacity: 0, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".final-cta", start: "top 75%" } });
      gsap.to(".ticker-track", { xPercent: -35, ease: "none", scrollTrigger: { trigger: ".ticker", start: "top bottom", end: "bottom top", scrub: 1 } });
    }, root);
    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return <main ref={root}>
    <header className="nav-wrap">
      <nav className="nav" aria-label="Main navigation">
        <BrandMark />
        <div className="nav-links">
          <a href="#story">OUR STORY</a><a href="#process">THE PROCESS</a><a href="#product">THE BOTTLE</a>
        </div>
        <a className="nav-cta" href="#contact">LET&apos;S TALK <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </nav>
      {menuOpen && <div className="mobile-menu" id="mobile-navigation">
        <a onClick={closeMenu} href="#story">OUR STORY</a><a onClick={closeMenu} href="#process">THE PROCESS</a><a onClick={closeMenu} href="#product">THE BOTTLE</a><a onClick={closeMenu} href="#contact">CONTACT</a>
      </div>}
    </header>

    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="ambient-field" aria-hidden="true"><i className="ambient-orb orb-a"/><i className="ambient-orb orb-b"/><i className="ambient-spark"/><i className="ambient-spark"/><i className="ambient-spark"/></div>
      <div className="hero-grain" aria-hidden="true"/>
      <div className="hero-topline"><span>FRESHLY PRESSED. ALWAYS REAL.</span><span>EST. WITH A LITTLE EXTRA RUSH ↗</span></div>
      <CaneStalk className="hero-cane hero-cane-left"/><CaneStalk className="hero-cane hero-cane-right"/>
      <div className="hero-content">
        <p className="hero-kicker"><span className="dot"/> INTRODUCING A FRESH KIND OF ENERGY</p>
        <h1 className="hero-title" id="hero-heading"><span className="line"><span>SWEET BY</span></span><span className="line line-outline"><span>NATURE.</span></span><span className="line"><span>FRESH BY</span></span><span className="line line-outline"><span>RUSH.</span></span></h1>
        <p className="hero-copy">Meet the good side of sweet.<br/>Real sugarcane. A whole new feeling.</p>
        <a className="round-cta hero-cta" href="#story">DISCOVER THE RUSH <ArrowUpRight size={17}/></a>
      </div>
      <div className="hero-product"><div className="hero-product-shadow"/><div className="hero-bottle"><Bottle/></div><div className="hero-sticker">100%<small>GOOD<br/>MOOD</small></div></div>
      <div className="hero-bottom"><span>01 — THE INTRODUCTION</span><span className="scroll-prompt">SCROLL TO FEEL THE FRESHNESS <ArrowDown size={14}/></span><span>250 ML / PURE CANE</span></div>
    </section>

    <section className="manifesto" id="story" aria-labelledby="story-heading">
      <div className="manifesto-top"><span>THE CANERUSH WAY</span><span>02 / A LITTLE ABOUT US</span></div>
      <div className="manifesto-inner"><p className="eyebrow">NOT YOUR EVERYDAY SWEET THING.</p>
        <h2 className="manifesto-title" id="story-heading"><span>ROOTED IN</span><span className="lime-word">NATURE.</span><span>MADE FOR</span><span className="lime-word">THE RUSH.</span></h2>
        <div className="manifesto-aside"><p>We believe the best kind of refreshment starts with something real. So we put sugarcane in the spotlight — celebrating its naturally sunny sweetness with a fresh, modern point of view.</p><a className="text-link" href="#process">GET TO KNOW THE PROCESS <ArrowUpRight size={15}/></a></div>
      </div>
      <div className="manifesto-stats"><div><strong>01</strong><span>ONE ROOTED INGREDIENT</span></div><div><strong>100<span>%</span></strong><span>CAN-DO ATTITUDE</span></div><div><strong>∞</strong><span>WAYS TO FEEL FRESH</span></div></div>
      <CaneStalk className="manifesto-cane"/>
    </section>

    <section className="product-stage" id="product" aria-label="The CANERUSH bottle, from clear glass to filled juice">
      <div className="ambient-field" aria-hidden="true"><i className="ambient-orb orb-a"/><i className="ambient-orb orb-b"/><i className="ambient-spark"/><i className="ambient-spark"/><i className="ambient-spark"/></div>
      <div className="stage-top"><span>03 / THE MAIN CHARACTER</span><span>MEET YOUR NEW PLUS-ONE</span></div>
      <div className="stage-orbit" aria-hidden="true"/>
      <div className="stage-cane-group" aria-hidden="true"><CaneStalk className="stage-cane stage-cane-left"/><CaneStalk className="stage-cane stage-cane-right"/></div>
      <div className="stage-press" aria-hidden="true"><div className="stage-press-beam"/><div className="stage-press-roller"/><div className="stage-press-base"/><span>FRESH PRESS</span></div>
      <div className="stage-droplets" aria-hidden="true">{Array.from({length:8},(_,i)=><i className="stage-droplet" key={i}/>)}</div>
      <div className="stage-juice-stream" aria-hidden="true"/>
      <div className="stage-product"><div className="stage-bottle"><Bottle animated/></div><div className="stage-glass-glint" aria-hidden="true"/><div className="stage-shadow"/></div>
      <div className="stage-copy stage-copy-one"><p className="eyebrow">01 / CLEAR AS IT GETS</p><h2>MADE TO<br/><em>SHINE.</em></h2><p>A clear glass silhouette lets the good stuff take centre stage.</p></div>
      <div className="stage-copy stage-copy-two"><p className="eyebrow">04 / THE FINAL POUR</p><h2>FRESHNESS,<br/><em>SEALED IN.</em></h2><p>From the first drop to the last, a little rush in every bottle.</p></div>
      <div className="stage-foot"><span>SCROLL TO FOLLOW THE FRESHNESS</span><span>250 ML / CANERUSH</span></div>
      <div className="stage-progress" aria-hidden="true"><span>01</span><span>02</span><span>03</span><span>04</span></div>
    </section>

    <section className="spec-strip" aria-label="Bottle specifications and concept flavours">
      <article className="spec-card"><span>THE FORMAT</span><strong>250 ML</strong><p>A bright little bottle for wherever the day goes.</p></article>
      <article className="spec-card"><span>THE PROMISE</span><strong>COLD-PRESSED*</strong><p>*Concept direction: no added sugar. Final process and formulation to be confirmed.</p></article>
      <article className="spec-card"><span>ON THE HORIZON</span><strong>GINGER · LIME</strong><p>Future flavour concepts, subject to product development.</p></article>
    </section>

    <section className="ticker" aria-label="Brand message"><div className="ticker-track"><span>PURE CANE ENERGY ✳ FRESH FEELING ✳ GOODNESS ON THE GO ✳　</span><span>PURE CANE ENERGY ✳ FRESH FEELING ✳ GOODNESS ON THE GO ✳</span></div></section>

    <section className="process" id="process" aria-labelledby="process-heading">
      <div className="process-head"><div><p className="eyebrow">04 / THE PROCESS</p><h2 id="process-heading">FROM THE<br/><em>GROUND UP.</em></h2></div><p>Good things have good beginnings. Get a little closer to the ingredient that started it all.</p></div>
      <div className="process-grid">
        <article className="process-card process-farm"><div className="process-visual farm-visual"><div className="sun-disc"/><CaneStalk className="farm-cane one"/><CaneStalk className="farm-cane two"/><CaneStalk className="farm-cane three"/><span className="visual-caption">GROWN WITH NATURE</span></div><div className="process-meta"><span>01 / THE ROOTS</span><ArrowUpRight size={18}/></div><h3>GOODNESS<br/>GROWS HERE.</h3><p>It all starts with sugarcane — a humble ingredient with a naturally bright side.</p></article>
        <article className="process-card process-press"><div className="process-visual press-visual"><div className="press-machine"><div className="machine-top"/><div className="roller roller-a"/><div className="roller roller-b"/><div className="machine-legs"/></div><div className="press-cane-line"/><span className="visual-caption">THE PRESSING MOMENT</span></div><div className="process-meta"><span>02 / THE PRESS</span><ArrowUpRight size={18}/></div><h3>THE SWEET<br/>SPOT.</h3><p>Our visual story follows the cane from its natural beginnings to the moment it becomes refreshment.</p></article>
        <article className="process-card process-bottle"><div className="process-visual bottle-visual"><Bottle small/><span className="visual-caption">READY FOR YOUR DAY</span></div><div className="process-meta"><span>03 / THE POUR</span><ArrowUpRight size={18}/></div><h3>FRESHNESS,<br/>SEALED IN.</h3><p>A bold little bottle with one big job: bring a fresh moment to your day.</p></article>
      </div>
      <p className="process-note">Brand concept imagery. Product formulation, sourcing, processing and packaging specifications to be confirmed.</p>
    </section>

    <section className="final-cta" id="contact"><div className="ambient-field" aria-hidden="true"><i className="ambient-orb orb-a"/><i className="ambient-orb orb-b"/><i className="ambient-spark"/><i className="ambient-spark"/></div><div className="final-top"><span>05 / YOUR NEXT FAVOURITE THING</span><span>GOOD DAYS START HERE</span></div><p className="eyebrow">READY WHEN YOU ARE.</p><h2 className="final-word">FEEL THE<br/><span>FRESHNESS.</span></h2><div className="final-bottom"><p>One little bottle.<br/>A whole lot of good energy.</p><a href={`mailto:${CONTACT_EMAIL}?subject=CANERUSH%20brand%20enquiry`} className="final-button">LET&apos;S MAKE IT FRESH <ArrowUpRight size={18}/></a></div><div className="final-cane-mark">✳</div></section>

    <footer className="footer"><div className="footer-main"><BrandMark light/><p>SQUEEZE THE GOODNESS.<br/>KEEP THE GOOD GOING.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div>
      <div className="footer-contact"><a href={`mailto:${CONTACT_EMAIL}?subject=CANERUSH%20enquiry`}><Mail size={15}/> {CONTACT_EMAIL}</a><span>PROJECT &amp; BRAND ENQUIRIES</span></div>
      <div className="footer-bottom"><span>© 2026 CANERUSH. BRAND CONCEPT.</span><span>MADE WITH A LITTLE EXTRA RUSH.</span><span className="footer-social"><a href="https://www.instagram.com/explore/tags/sugarcanejuice/" target="_blank" rel="noreferrer" aria-label="Explore sugarcane juice on Instagram"><Instagram size={15}/> INSTAGRAM</a><a href="https://www.linkedin.com/search/results/companies/?keywords=beverage" target="_blank" rel="noreferrer" aria-label="Explore beverage companies on LinkedIn"><Linkedin size={15}/> LINKEDIN</a></span></div>
      <div className="credit">A DIGITAL BRAND EXPERIENCE BY <a href="https://sunpartechnologies.vercel.app/" target="_blank" rel="noreferrer"><strong>SUNPAR TECHNOLOGIES ↗</strong></a></div>
    </footer>
  </main>;
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Bottle from "@/components/Bottle";
import BottleStory from "@/components/BottleStory";
import CaneStalk from "@/components/CaneStalk";
import { FLAVOURS } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const TICKER = ["Sweet by nature", "Fresh by rush", "Squeeze the goodness", "Keep the good going"];

export default function Home() {
  return <>
    <section className="hero" id="home">
      <div className="orb orb-a" aria-hidden="true"/><div className="orb orb-b" aria-hidden="true"/>
      <div className="hero-cane" data-parallax="-140" aria-hidden="true"><CaneStalk/></div>
      <div className="hero-product" data-parallax="90">
        <div className="hero-halo" aria-hidden="true"/><div className="hero-shadow" aria-hidden="true"/>
        <div className="hero-enter"><div className="hero-float"><Bottle/></div></div>
        <div className="hero-sticker">100%<small>good mood</small></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title"><span className="rise">Sweet by</span> <span className="rise outline">nature.</span> <span className="rise">Fresh by</span> <span className="rise outline">rush.</span></h1>
        <p className="rise">Meet the good side of sweet: the sugarcane juice you know from the roadside stand, reimagined in a bottle.</p>
        <div className="rise"><Link className="button" href="/story">Discover the rush <ArrowUpRight size={17}/></Link></div>
      </div>
      <a className="scroll-prompt" href="#story">Scroll to feel the freshness <ArrowDown size={14}/></a>
    </section>

    <section className="manifesto" id="story">
      <div className="manifesto-cane" data-parallax="-160" aria-hidden="true"><CaneStalk/></div>
      <h2 className="display"><span data-reveal>Rooted in</span><span className="lime" data-reveal>nature.</span><span data-reveal>Made for</span><span className="lime" data-reveal>the rush.</span></h2>
      <div className="manifesto-aside" data-reveal>
        <p>The best refreshment starts with something real. So we put sugarcane in the spotlight and kept everything around it simple: one plant, one press, one good-looking bottle.</p>
        <Link className="text-link" href="/story">Read our story <ArrowRight size={16}/></Link>
      </div>
      <dl className="stats">
        <div data-reveal><dt>1</dt><dd>hero ingredient</dd></div>
        <div data-reveal><dt>250<small>ml</small></dt><dd>in every bottle</dd></div>
        <div data-reveal><dt>3</dt><dd>flavours on the drawing board</dd></div>
      </dl>
    </section>

    <BottleStory/>

    <div className="ticker"><p className="sr-only">{TICKER.join(". ")}.</p><div className="ticker-track" aria-hidden="true">{[0, 1].map(n => <div key={n}>{[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t} <b>✳</b></span>)}</div>)}</div></div>

    <section className="section process" id="process">
      <div className="section-head"><h2 className="display" data-reveal>From the <em>ground up.</em></h2><p data-reveal>Good things have good beginnings. Follow the cane from the field to the bottle.</p></div>
      <div className="cards">
        <Link className="card" href="/sugarcane" data-reveal>
          <div className="card-art art-farm"><div className="sun"/><CaneStalk className="c1"/><CaneStalk className="c2"/><CaneStalk className="c3"/></div>
          <h3>Goodness grows here <ArrowUpRight/></h3><p>Get to know sugarcane, the giant grass behind the sweetness.</p>
        </Link>
        <Link className="card" href="/process" data-reveal>
          <div className="card-art art-press"><svg viewBox="0 0 300 260"><path d="M50 40v180M250 40v180M50 44h200M50 216h70M180 216h70" stroke="#103b27" strokeWidth="14" strokeLinecap="round" fill="none"/><rect x="138" y="-20" width="24" height="150" fill="#8fae3a"/><path d="M138 30h24M138 80h24" stroke="#5d7a25" strokeWidth="4"/><rect x="145" y="130" width="10" height="150" rx="5" fill="#f7f0a0"/>{[107, 193].map((x, i) => <g className={i ? "spin back" : "spin"} key={x}><circle cx={x} cy="130" r="40" fill="#e9f59a" stroke="#103b27" strokeWidth="9"/><path d={`M${x - 26} 130h52M${x} 104v52M${x - 18} 112l36 36M${x + 18} 112l-36 36`} stroke="#7a9c2b" strokeWidth="5" strokeLinecap="round"/></g>)}</svg></div>
          <h3>The sweet spot <ArrowUpRight/></h3><p>Six steps from stalk to seal, and why timing is everything.</p>
        </Link>
        <Link className="card" href="/bottle" data-reveal>
          <div className="card-art art-bottle"><Bottle/></div>
          <h3>Ready for your day <ArrowUpRight/></h3><p>A closer look at the clear glass, the label and what goes inside.</p>
        </Link>
      </div>
    </section>

    <section className="section teaser">
      <div className="section-head"><h2 className="display" data-reveal>Pick your <em>rush.</em></h2><p data-reveal>One original and two ideas we can&apos;t stop thinking about.</p></div>
      <div className="teaser-row">{FLAVOURS.map(f => <Link key={f.tint} href={`/flavours#${f.tint}`} className={`teaser-item tint-${f.tint}`} data-reveal><Bottle tint={f.tint} name={f.label}/><h3>{f.name}</h3><p>{f.line}</p></Link>)}</div>
    </section>

    <section className="final" id="contact">
      <div className="orb orb-a" aria-hidden="true"/><div className="final-mark" aria-hidden="true">✳</div>
      <h2 data-reveal>Feel the<br/><span className="outline">freshness.</span></h2>
      <div className="final-row" data-reveal><p>Stock it, make it, or help shape it. If CANERUSH gets you thinking, we would love to hear from you.</p><Link className="button" href="/contact">Let&apos;s make it fresh <ArrowUpRight size={18}/></Link></div>
    </section>
  </>;
}

import type { Metadata } from "next";
import Bottle from "@/components/Bottle";
import { NextPage, PageHero } from "@/components/PageParts";
import { STEPS } from "@/lib/content";

export const metadata: Metadata = { title: "The Process", description: "Six steps from sugarcane stalk to sealed bottle, and the details still to be confirmed.", alternates: { canonical: "/process" } };

export default function Process() {
  return <>
    <PageHero tone="yellow" title="Stalk to seal," accent="step by step." intro="Making cane juice is easy. Keeping it tasting like it was pressed a minute ago is the real craft. Here is how we plan to do it."/>
    <section className="section steps-layout">
      <div className="steps-side"><div className="steps-sticky" data-fill><Bottle/></div></div>
      <ol className="timeline steps"><i className="timeline-line" data-grow aria-hidden="true"/>{STEPS.map((s, i) => <li key={s.title} data-reveal><span className="step-no">{i + 1}</span><h2>{s.title}</h2><p>{s.text}</p><p className="confirm"><b>To be confirmed:</b> {s.confirm}</p></li>)}</ol>
    </section>
    <section className="section clock">
      <h2 className="display" data-reveal>Why the <em>hurry?</em></h2>
      <div className="prose"><p data-reveal>The moment cane is crushed, natural enzymes meet the air and the juice starts to darken. Leave it in the warmth and wild yeasts get to work on the sugar too.</p><p data-reveal>That is why the best juice stands press to order. For a bottled drink, it means a cold, clean and quick route from press to cap, checked by proper food-safety testing before anyone takes a sip.</p></div>
    </section>
    <NextPage href="/bottle" text="Next, hold the result" title="The bottle"/>
  </>;
}

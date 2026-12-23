import type { Metadata } from "next";
import Bottle from "@/components/Bottle";
import { NextPage, PageHero } from "@/components/PageParts";
import { FLAVOURS } from "@/lib/content";

export const metadata: Metadata = { title: "Flavours", description: "The Original, Ginger and Lime: the CANERUSH flavour range in development.", alternates: { canonical: "/flavours" } };

export default function Flavours() {
  return <>
    <PageHero tone="cream" title="One cane," accent="three moods." intro="The Original leads the way. Ginger and Lime are borrowed from the way people already love to drink cane juice."/>
    {FLAVOURS.map(f => <section className={`flavour tint-${f.tint}`} id={f.tint} key={f.tint}>
      <div className="flavour-bottle" data-parallax="-70"><Bottle tint={f.tint} name={f.label}/></div>
      <div className="flavour-copy"><p className="tag" data-reveal>{f.status}</p><h2 className="display" data-reveal>{f.name}</h2><p className="lead" data-reveal>{f.about}</p><dl data-reveal>{f.notes.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl></div>
    </section>)}
    <section className="section where-now"><h2 className="display" data-reveal>Still <em>simmering.</em></h2><p data-reveal>Tasting notes describe what we are aiming for. Recipes will change as we test them, and a new idea may well elbow its way in. Got one? Tell us.</p></section>
    <NextPage href="/faq" text="Next, get some answers" title="Questions"/>
  </>;
}

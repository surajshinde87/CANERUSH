import type { Metadata } from "next";
import Bottle from "@/components/Bottle";
import { NextPage, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "The Bottle", description: "Inside the CANERUSH bottle design: 250 ml of sugarcane juice in clear glass.", alternates: { canonical: "/bottle" } };

const PARTS = [
  ["The cap", "Deep forest green with a ridged edge, so it is easy to grip with cold hands."],
  ["The glass", "Clear from shoulder to base. The juice is the best-looking thing about the bottle, so nothing gets in its way."],
  ["The label", "Warm cream, bold type and a little cane sprout. Easy to spot in a busy fridge."],
  ["The shape", "Broad shoulders and flat sides that sit neatly in a bag, a door shelf or your palm."],
];
const SPECS = [["Drink", "Sugarcane juice"], ["Size", "250 ml"], ["Material", "Clear glass, supplier to be confirmed"], ["Best served", "Well chilled"], ["Added sugar", "None intended, subject to final recipe"], ["Nutrition", "To follow lab testing"], ["Shelf life", "To follow stability testing"], ["Status", "Design concept, not on sale"]];
const SERVES = [["Straight up", "Ice cold from the bottle. No glass, no fuss."], ["The juice stand", "Over crushed ice with lime, a slice of ginger and a pinch of black salt."], ["The slow afternoon", "In a tall glass with bruised mint and a splash of soda."]];

export default function BottlePage() {
  return <>
    <PageHero tone="lime" title="Small bottle." accent="Big mood." intro="250 ml of sugarcane juice in clear glass. Made to be seen, made to be shared, and just the right size to finish on your own."><Bottle className="floating"/></PageHero>
    <section className="section anatomy">
      <div className="anatomy-bottle" data-reveal><Bottle/></div>
      <div><h2 className="display" data-reveal>Every part <em>has a job.</em></h2><dl>{PARTS.map(([t, x]) => <div key={t} data-reveal><dt>{t}</dt><dd>{x}</dd></div>)}</dl></div>
    </section>
    <section className="section serves"><h2 className="display" data-reveal>Three ways <em>to pour.</em></h2><div className="belief-list">{SERVES.map(([t, x]) => <div key={t} data-reveal><h3>{t}</h3><p>{x}</p></div>)}</div></section>
    <section className="section specs"><h2 className="display" data-reveal>The <em>details.</em></h2><dl data-reveal>{SPECS.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl></section>
    <NextPage href="/flavours" text="Next, choose a favourite" title="Flavours"/>
  </>;
}

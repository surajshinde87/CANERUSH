import type { Metadata } from "next";
import CaneStalk from "@/components/CaneStalk";
import { NextPage, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "Sugarcane", description: "What sugarcane is, how it grows, what the world calls its juice and what happens to the fibre left behind.", alternates: { canonical: "/sugarcane" } };

const GROWTH = [
  ["Planting", "Growers rarely use seed. They lay short pieces of stalk, called setts, in the soil, and each bud can become a new plant."],
  ["Shooting up", "New stems appear and leaves fill in. Cane is very good at turning strong sunlight into growth, so warmth and water matter most here."],
  ["Ripening", "Growth slows and sugar collects in the stalk. In most regions the full journey takes roughly 10 to 18 months."],
  ["Harvest, then again", "The stalks are cut close to the ground. The roots stay put and send up a fresh crop, a practice known as ratooning."],
];
const NAMES = [["Ganne ka ras", "India"], ["Nước mía", "Vietnam"], ["Caldo de cana", "Brazil"], ["Guarapo", "Colombia and Cuba"], ["Aseer asab", "Egypt"]];

export default function Sugarcane() {
  return <>
    <PageHero tone="lime" title="It's a grass." accent="A very big one." intro="Sugarcane belongs to the same plant family as rice, wheat and bamboo. It just happens to grow taller than your front door and fill itself with sweet juice."><CaneStalk className="lean-l"/><CaneStalk/><CaneStalk className="lean-r"/></PageHero>
    <section className="section fact-row">
      <div data-reveal><strong>2 to 6 m</strong><p>Typical height of a mature stalk, depending on the variety and the climate.</p></div>
      <div data-reveal><strong>Brazil, India</strong><p>The two largest growers. Cane thrives across the warm, wet tropics and subtropics.</p></div>
      <div data-reveal><strong>Śarkarā</strong><p>The Sanskrit word that travelled through Persian and Arabic to become “sugar”.</p></div>
    </section>
    <section className="section growth">
      <h2 className="display" data-reveal>From sett <em>to stalk.</em></h2>
      <ol className="timeline"><i className="timeline-line" data-grow aria-hidden="true"/>{GROWTH.map(([t, x]) => <li key={t} data-reveal><h3>{t}</h3><p>{x}</p></li>)}</ol>
    </section>
    <section className="section names">
      <h2 className="display" data-reveal>One juice, <em>many names.</em></h2>
      <ul>{NAMES.map(([n, p]) => <li key={n} data-reveal><strong>{n}</strong><span>{p}</span></li>)}</ul>
    </section>
    <section className="section prose-split">
      <h2 className="display" data-reveal>Nothing much <em>goes to waste.</em></h2>
      <div className="prose">
        <p data-reveal>Pressing leaves behind bagasse, the dry fibre of the stalk. Around the world it is burned to power sugar mills, turned into paper and moulded into plates and packaging.</p>
        <p data-reveal>That gives us ideas. A carton or carrier made with cane fibre would be a fitting home for a cane drink, and it is something we would like to explore with the right packaging partner.</p>
      </div>
    </section>
    <NextPage href="/process" text="Next, see how it is made" title="The process"/>
  </>;
}

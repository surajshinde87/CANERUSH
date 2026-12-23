import type { Metadata } from "next";
import CaneStalk from "@/components/CaneStalk";
import { NextPage, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "Our Story", description: "Why CANERUSH exists: a street-side classic, treated with the care of a modern drinks brand.", alternates: { canonical: "/story" } };

const BELIEFS = [
  ["Let the plant lead", "Sugarcane already tastes good. Our job is to stay out of its way: short recipes, clear glass and nothing dressed up as something it isn't."],
  ["Joy is a good reason", "Not every drink needs a mission or a miracle claim. Some are simply cold, sweet and exactly what you wanted."],
  ["Say it straight", "Cane juice contains natural sugar and we will always say so. If a detail isn't decided yet, we tell you that too."],
];

export default function Story() {
  return <>
    <PageHero tone="forest" title="A street classic," accent="bottled up." intro="CANERUSH began with a simple question: why is one of the most refreshing drinks in the world so hard to find once you leave the juice stand?"><CaneStalk className="lean-l"/><CaneStalk className="lean-r"/></PageHero>
    <section className="section prose-split">
      <h2 className="display" data-reveal>You know <em>the sound.</em></h2>
      <div className="prose">
        <p data-reveal>The rattle of the rollers. The bells some vendors tie to the wheel. A long green stalk goes in, a frothy glass comes out, and for a minute the heat of the day doesn&apos;t matter.</p>
        <p data-reveal>Sugarcane juice is loved from Mumbai to Hanoi to São Paulo. Yet it is almost always a drink you have to be standing in the right place to enjoy. It is pressed to order, poured into a glass and gone.</p>
        <p data-reveal>CANERUSH imagines that same moment in a bottle you can take with you. Not a syrup and not a cane-flavoured soda, but the juice itself, presented with the care it has always deserved.</p>
      </div>
    </section>
    <section className="section beliefs">
      <h2 className="display" data-reveal>What we <em>stand for.</em></h2>
      <div className="belief-list">{BELIEFS.map(([t, x]) => <div key={t} data-reveal><h3>{t}</h3><p>{x}</p></div>)}</div>
    </section>
    <section className="section name-block">
      <h2 className="name-split" aria-label="Cane plus rush"><span data-reveal>Cane</span><span className="outline" data-reveal>rush</span></h2>
      <div className="name-notes"><p data-reveal><b>Cane</b> is the plant. Tall, tough and full of sunshine, it is the reason any of this works.</p><p data-reveal><b>Rush</b> is the feeling. That first cold sip, the small lift, the sense that the day just got better.</p></div>
    </section>
    <section className="section where-now" >
      <h2 className="display" data-reveal>Where we <em>are now.</em></h2>
      <p data-reveal>CANERUSH is a brand concept created by SunPar Technologies. The name, look and direction are here. The recipe, partners and production come next, and we would rather show you an honest work in progress than promise something we haven&apos;t made yet.</p>
    </section>
    <NextPage href="/sugarcane" text="Next, meet the plant" title="Sugarcane"/>
  </>;
}

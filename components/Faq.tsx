"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<string | null>(FAQS[0].items[0][0]);
  return <>{FAQS.map((g, gi) => <section className="section faq-group" key={g.group}>
    <h2 data-reveal>{g.group}</h2>
    <div>{g.items.map(([q, a], i) => {
      const on = open === q, id = `faq-${gi}-${i}`;
      return <div className="faq-item" key={q} data-open={on || undefined}>
        <h3><button aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? null : q)}>{q}<Plus aria-hidden="true"/></button></h3>
        <div className="faq-answer" id={id} inert={!on}><div><p>{a}</p></div></div>
      </div>;
    })}</div>
  </section>)}</>;
}

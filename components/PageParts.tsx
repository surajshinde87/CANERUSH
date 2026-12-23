import Link from "next/link";
import { ArrowRight } from "lucide-react";

type HeroProps = { tone: "yellow" | "lime" | "forest" | "cream"; title: string; accent: string; intro: string; children?: React.ReactNode };

/** Opening section of every inner page. */
export function PageHero({ tone, title, accent, intro, children }: HeroProps) {
  return <section className={`page-hero tone-${tone}` + (children ? " has-art" : "")}>
    <div className="page-hero-copy">
      <h1><span className="rise">{title}</span> <span className="rise accent">{accent}</span></h1>
      <p className="rise">{intro}</p>
    </div>
    {children && <div className="page-hero-art" aria-hidden="true">{children}</div>}
  </section>;
}

export function NextPage({ href, title, text }: { href: string; title: string; text: string }) {
  return <section className="next-page"><Link href={href}><span><small>{text}</small><strong>{title}</strong></span><ArrowRight aria-hidden="true"/></Link></section>;
}

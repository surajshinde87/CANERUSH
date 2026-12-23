import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <section className="page-hero tone-yellow not-found"><div className="page-hero-copy"><h1><span className="rise">All squeezed</span> <span className="rise accent">out.</span></h1><p className="rise">There is nothing at this address. The page may have moved, or the link may be mistyped.</p><div className="rise"><Link className="button" href="/">Back to the home page <ArrowRight size={17}/></Link></div></div></section>;
}

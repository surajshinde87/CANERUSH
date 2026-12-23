import type { Metadata } from "next";
import Faq from "@/components/Faq";
import { NextPage, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "FAQ", description: "Straight answers about CANERUSH, sugarcane juice, sugar content, the bottle and working with us.", alternates: { canonical: "/faq" } };

export default function FaqPage() {
  return <>
    <PageHero tone="yellow" title="Good questions," accent="straight answers." intro="What CANERUSH is, what will go in the bottle and what we are still working out."/>
    <Faq/>
    <NextPage href="/contact" text="Still curious?" title="Get in touch"/>
  </>;
}

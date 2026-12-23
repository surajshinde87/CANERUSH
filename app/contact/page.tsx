import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/PageParts";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Talk to us about stocking, making or shaping CANERUSH.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return <>
    <PageHero tone="lime" title="Let's make" accent="it fresh." intro="Growers, bottlers, shop owners, designers and people with strong opinions about ginger: come and say hello."/>
    <section className="section contact-layout">
      <div className="contact-aside">
        <div><h2>Email us</h2><a href={`mailto:${CONTACT_EMAIL}?subject=CANERUSH%20enquiry`}>{CONTACT_EMAIL}</a></div>
        <div><h2>Helpful to include</h2><p>Who you are, where you are based and what you have in mind. For stocking or production, a rough idea of volume helps too.</p></div>
        <div><h2>Good to know</h2><p>CANERUSH is a brand concept managed by SunPar Technologies. We can&apos;t take product orders at this stage.</p></div>
      </div>
      <ContactForm/>
    </section>
  </>;
}

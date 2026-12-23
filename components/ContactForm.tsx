"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";

const TOPICS = ["Stocking CANERUSH", "Growing or making it", "Press and images", "Flavour idea", "Something else"];

/** Writes the visitor's message into their own email app. Nothing is stored or sent by the site. */
export default function ContactForm() {
  const [note, setNote] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `CANERUSH: ${data.get("topic")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNote(`Your email app should now be open with the message ready to send. If nothing happened, write to ${CONTACT_EMAIL}.`);
  }

  return <form className="contact-form" onSubmit={submit}>
    <label>Your name<input name="name" autoComplete="name" required maxLength={80}/></label>
    <label>What is it about?<select name="topic">{TOPICS.map(t => <option key={t}>{t}</option>)}</select></label>
    <label>Your message<textarea name="message" rows={6} required maxLength={1500}/></label>
    <button className="button" type="submit">Open in my email app <ArrowUpRight size={17}/></button>
    <p className="form-note" role="status">{note || "Nothing is sent until you press send in your email app."}</p>
  </form>;
}

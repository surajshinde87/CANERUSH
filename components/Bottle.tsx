import { useId } from "react";
import { TINTS, type TintName } from "@/lib/site";

const GLASS = "M78 26V58C78 76 8 72 8 114V460Q8 492 40 492H160Q192 492 192 460V114C192 72 122 76 122 58V26Z";
const INNER = "M84 30V62C84 82 15 80 15 116V458Q15 485 42 485H158Q185 485 185 458V116C185 80 116 82 116 62V30Z";
// Repeats every 100 units, so sliding it by exactly 100 loops without a seam.
const WAVE = "M-100 128q25-9 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V520H-100Z";

type ArtProps = { tint?: TintName; name?: string };

/** The bottle as SVG groups in a 200 x 500 box, so scenes can animate its parts. */
export function BottleArt({ tint = "original", name = "The Original" }: ArtProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = TINTS[tint];
  return <g className="b">
    <defs>
      <linearGradient id={id + "j"}><stop offset="0" stopColor={c.deep}/><stop offset=".3" stopColor={c.mid}/><stop offset=".55" stopColor={c.light}/><stop offset=".8" stopColor={c.mid}/><stop offset="1" stopColor={c.deep}/></linearGradient>
      <linearGradient id={id + "g"}><stop offset="0" stopColor="#fff" stopOpacity=".5"/><stop offset=".14" stopColor="#fff" stopOpacity=".12"/><stop offset=".5" stopColor="#fff" stopOpacity=".26"/><stop offset=".86" stopColor="#fff" stopOpacity=".06"/><stop offset="1" stopColor="#fff" stopOpacity=".5"/></linearGradient>
      <linearGradient id={id + "c"}><stop offset="0" stopColor="#0b3320"/><stop offset=".4" stopColor="#2f6b48"/><stop offset="1" stopColor="#0b3320"/></linearGradient>
      <linearGradient id={id + "s"} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".95"/><stop offset=".6" stopColor="#fff" stopOpacity=".25"/><stop offset="1" stopColor="#fff" stopOpacity=".6"/></linearGradient>
      <clipPath id={id + "i"}><path d={INNER}/></clipPath>
    </defs>
    <path d={GLASS} fill={`url(#${id}g)`}/>
    <g clipPath={`url(#${id}i)`}>
      <g className="b-liquid">
        <path className="b-wave b-wave-back" d={WAVE} fill={c.light} opacity=".75" transform="translate(0 -5)"/>
        <path className="b-wave" d={WAVE} fill={`url(#${id}j)`}/>
        <g fill="#fff" opacity=".45"><circle cx="52" cy="190" r="3"/><circle cx="146" cy="168" r="2.2"/><circle cx="128" cy="412" r="3"/><circle cx="60" cy="440" r="2"/><circle cx="98" cy="205" r="1.8"/></g>
      </g>
      <g className="b-sweep" opacity="0"><path d="M-70 0h46L-84 500h-46Z" fill="#fff" opacity=".55"/></g>
    </g>
    <path d={GLASS} fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="3"/>
    <path d={GLASS} fill="none" stroke="#3f6b45" strokeOpacity=".55" strokeWidth="1.2"/>
    <rect x="22" y="124" width="7" height="330" rx="3.5" fill={`url(#${id}s)`}/>
    <rect x="175" y="150" width="3" height="280" rx="1.5" fill="#fff" opacity=".5"/>
    <g fill="#fff" opacity=".8"><ellipse cx="44" cy="150" rx="2.4" ry="4"/><ellipse cx="160" cy="196" rx="2" ry="3.2"/><ellipse cx="42" cy="404" rx="2" ry="3"/><ellipse cx="158" cy="430" rx="2.6" ry="4.2"/><ellipse cx="112" cy="136" rx="1.8" ry="3"/></g>
    <g className="b-label">
      <rect x="20" y="222" width="160" height="164" rx="3" fill={c.label}/>
      <path d="M100 262v-22M100 252c-7 0-11-4-12-10 7 0 11 4 12 10ZM100 248c2-6 6-9 12-9-1 6-5 9-12 9Z" fill="none" stroke={c.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <g fill={c.ink} textAnchor="middle">
        <text className="b-name" x="100" y="299">CANE</text><text className="b-name" x="100" y="331">RUSH</text>
        <text className="b-small" x="100" y="352">SUGARCANE JUICE</text>
        <text className="b-small" x="100" y="369">{name.toUpperCase()} · 250 ML</text>
      </g>
    </g>
    <g className="b-cap"><rect x="70" y="0" width="60" height="30" rx="6" fill={`url(#${id}c)`}/><path d="M80 7v17M90 7v17M100 7v17M110 7v17M120 7v17" stroke="#fff" strokeOpacity=".16" strokeWidth="2"/></g>
  </g>;
}

export default function Bottle({ className = "", ...art }: ArtProps & { className?: string }) {
  return <svg className={"bottle " + className} viewBox="-4 -4 208 504" role="img" aria-label={`CANERUSH ${art.name ?? "The Original"} glass bottle, 250 ml`}><BottleArt {...art}/></svg>;
}

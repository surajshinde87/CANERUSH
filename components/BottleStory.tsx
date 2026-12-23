"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BottleArt } from "./Bottle";
import { CaneArt } from "./CaneStalk";

const CHAPTERS = [
  { step: "Glass", title: "Made to", accent: "shine.", text: "It starts with a clear bottle and nothing to hide. The colour you see is the colour of the juice." },
  { step: "Cane", title: "Enter", accent: "the cane.", text: "One tall, sun-loving grass, and the only star of the original recipe." },
  { step: "Press", title: "Squeeze", accent: "the good.", text: "Rollers turn, the stalk gives way and pale gold juice runs straight down." },
  { step: "Seal", title: "Freshness,", accent: "sealed in.", text: "Filled, capped and labelled. A juice-stand moment that fits in your hand." },
];
/** Where each chapter begins on the 0 to 100 timeline. */
const STARTS = [0, 20, 42, 78];

export default function BottleStory() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const copy = gsap.utils.toArray<HTMLElement>(".story-copy");
      gsap.set(copy.slice(1), { autoAlpha: 0, y: 40 });
      gsap.set(".s-cane-l", { x: -420, rotation: -30, svgOrigin: "110 470", opacity: 0 });
      gsap.set(".s-cane-r", { x: 420, rotation: 30, svgOrigin: "490 470", opacity: 0 });
      // The press and canes leave by moving off-screen: fading large clipped groups stalls the GPU.
      gsap.set(".s-press", { y: -420 });
      gsap.set(".s-feed", { y: -130 });
      gsap.set(".s-stream", { scaleY: 0, svgOrigin: "300 158" });
      gsap.set(".s-bottle .b-liquid", { y: 400 });
      gsap.set(".s-bottle .b-cap", { y: -170, opacity: 0 });
      gsap.set(".s-bottle .b-label", { opacity: 0, scale: 0.86, transformOrigin: "50% 50%" });
      gsap.set(".s-tilt", { rotation: 7, svgOrigin: "300 480" });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6,
          onUpdate: self => {
            const at = self.progress * 100;
            setActive(STARTS.reduce((found, start, i) => (at >= start ? i : found), 0));
          },
        },
      });
      tl.to(".story-bar i", { scaleX: 1, duration: 100, ease: "none" }, 0);
      STARTS.slice(1).forEach((start, i) => {
        tl.to(copy[i], { autoAlpha: 0, y: -40, duration: 4, ease: "power2.in" }, start - 4)
          .to(copy[i + 1], { autoAlpha: 1, y: 0, duration: 5, ease: "power2.out" }, start);
      });
      tl.to(".s-tilt", { rotation: 0, duration: 20 }, 0)
        // 2: cane arrives either side
        .to(".s-cane-l", { x: 0, rotation: -7, opacity: 1, duration: 13, ease: "power3.out" }, 19)
        .to(".s-cane-r", { x: 0, rotation: 7, opacity: 1, duration: 13, ease: "power3.out" }, 21)
        // 3: cane lifts away, is fed through the rollers, and the bottle fills
        .to(".s-cane-l,.s-cane-r", { y: -980, duration: 10, ease: "power2.in" }, 41)
        .to(".s-press", { y: 0, duration: 9, ease: "power3.out" }, 42)
        .to(".s-feed", { y: 15, duration: 3, ease: "none" }, 49)
        .to(".s-feed", { y: 510, duration: 24, ease: "none" }, 52)
        .to(".s-roll-l", { rotation: 620, svgOrigin: "262 118", duration: 25, ease: "none" }, 51)
        .to(".s-roll-r", { rotation: -620, svgOrigin: "338 118", duration: 25, ease: "none" }, 51)
        .to(".s-stream", { scaleY: 1, duration: 3, ease: "power2.in" }, 54)
        .to(".s-bottle .b-liquid", { y: 0, duration: 19, ease: "none" }, 57)
        .to(".s-stream", { opacity: 0, duration: 2, ease: "none" }, 75)
        // 4: press leaves, cap and label land
        .to(".s-press", { y: -420, duration: 7, ease: "power2.in" }, 77)
        .to(".s-bottle .b-cap", { y: 0, opacity: 1, duration: 6, ease: "power3.out" }, 83)
        .to(".s-bottle .b-label", { opacity: 1, scale: 1, duration: 6, ease: "power3.out" }, 86)
        .set(".s-bottle .b-sweep", { opacity: 1 }, 90)
        .to(".s-bottle .b-sweep", { x: 380, duration: 6, ease: "power1.inOut" }, 90)
        .to({}, { duration: 4 }, 96);
    });
    return () => mm.revert();
  }, []);

  return <section className="story-scroll" id="product" ref={root} aria-label="How a CANERUSH bottle comes together">
    <div className="story-pin">
      <div className="story-rings" aria-hidden="true"/>
      <svg className="story-scene" viewBox="0 0 600 760" aria-hidden="true">
        <defs>
          <clipPath id="feed-clip"><rect x="240" y="-600" width="120" height="720"/></clipPath>
          <linearGradient id="stream-fill"><stop offset="0" stopColor="#b9b53f"/><stop offset=".5" stopColor="#f3ec95"/><stop offset="1" stopColor="#b9b53f"/></linearGradient>
          <radialGradient id="floor-fill"><stop offset="0" stopColor="#3f5c1a" stopOpacity=".4"/><stop offset="1" stopColor="#3f5c1a" stopOpacity="0"/></radialGradient>
        </defs>
        <ellipse cx="300" cy="722" rx="170" ry="22" fill="url(#floor-fill)"/>
        <g className="s-cane-l"><g transform="translate(76 220)"><CaneArt/></g></g>
        <g className="s-cane-r"><g transform="translate(524 220) scale(-1 1)"><CaneArt/></g></g>
        <rect className="s-stream" x="295" y="158" width="10" height="548" rx="5" fill="url(#stream-fill)"/>
        <g className="s-tilt"><g className="s-bottle" transform="translate(200 222)"><BottleArt/></g></g>
        <g className="s-press">
          <g clipPath="url(#feed-clip)"><g className="s-feed"><g transform="translate(250 -390)"><CaneArt/></g></g></g>
          <path d="M196 60v116M404 60v116" stroke="#103b27" strokeWidth="14" strokeLinecap="round"/>
          <path d="M196 62h58M346 62h58" stroke="#103b27" strokeWidth="14" strokeLinecap="round"/>
          {["l", "r"].map((side, i) => { const x = 262 + i * 76; return <g className={"s-roll-" + side} key={side}>
            <circle cx={x} cy="118" r="36" fill="#e9f59a" stroke="#103b27" strokeWidth="8"/>
            <path d={`M${x - 24} 118h48M${x} 94v48M${x - 17} 101l34 34M${x + 17} 101l-34 34`} stroke="#7a9c2b" strokeWidth="5" strokeLinecap="round"/>
            <circle cx={x} cy="118" r="8" fill="#103b27"/></g>; })}
          <path d="M196 172h84M320 172h84" stroke="#103b27" strokeWidth="14" strokeLinecap="round"/>
        </g>
      </svg>
      <div className="story-copies">
        {CHAPTERS.map((c, i) => <div className={"story-copy" + (i % 2 ? " is-right" : "")} key={c.step}>
          <h2>{c.title}{" "}<br/><em>{c.accent}</em></h2><p>{c.text}</p>
        </div>)}
      </div>
      <div className="story-bar" aria-hidden="true"><i/>{CHAPTERS.map((c, i) => <span key={c.step} style={{ left: STARTS[i] + "%" }} data-on={i <= active || undefined}>{c.step}</span>)}</div>
    </div>
  </section>;
}

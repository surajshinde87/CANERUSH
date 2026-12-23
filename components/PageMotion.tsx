"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis } from "./SmoothScroll";

/**
 * Scroll motion for any page, driven by attributes:
 *   data-reveal          rises and fades in once, staggered with its neighbours
 *   data-parallax="-80"  drifts by that many pixels while its section crosses the screen
 *   data-grow            scales from 0 to 1 vertically as its parent is read
 *   data-fill            fills the bottle inside it while its section is read
 * Content is only hidden when it starts below the fold, so nothing visible ever blinks out.
 */
export default function PageMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    // Wait a frame so the router has set the new page's scroll position first.
    const frame = requestAnimationFrame(() => {
      getLenis()?.resize();
      getLenis()?.scrollTo(window.scrollY, { immediate: true, force: true });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const below = gsap.utils.toArray<HTMLElement>("[data-reveal]").filter(el => el.getBoundingClientRect().top > window.innerHeight * 0.9);
        if (below.length) {
          gsap.set(below, { y: 40, opacity: 0 });
          ScrollTrigger.batch(below, {
            start: "top 92%",
            once: true,
            onEnter: batch => gsap.to(batch, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.09, overwrite: true, clearProps: "transform,opacity" }),
          });
        }
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach(el => {
          const section = el.closest("section") ?? el;
          const atTop = section.getBoundingClientRect().top + window.scrollY < window.innerHeight * 0.5;
          gsap.fromTo(el, { y: atTop ? 0 : -Number(el.dataset.parallax) / 2 }, {
            y: Number(el.dataset.parallax) / (atTop ? 1 : 2), ease: "none",
            scrollTrigger: { trigger: section, start: atTop ? "top top" : "top bottom", end: "bottom top", scrub: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-grow]").forEach(el => {
          gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 65%", end: "bottom 65%", scrub: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-fill]").forEach(el => {
          gsap.fromTo(el.querySelector(".b-liquid"), { y: 330 }, { y: 0, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: "top 40%", end: "bottom 80%", scrub: 0.4 } });
        });
      });
      ScrollTrigger.refresh();
    });
    return () => { cancelAnimationFrame(frame); mm.revert(); };
  }, []);

  return <div className="page" ref={root}>{children}</div>;
}

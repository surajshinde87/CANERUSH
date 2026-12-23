"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/** One scroll engine for the whole site, stepped by GSAP's ticker so scroll and scrubbed motion share a frame. */
export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({ lerp: 0.11, anchors: { offset: -80 } });
    lenis = instance;
    instance.on("scroll", ScrollTrigger.update);
    const step = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(step);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(step);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
      lenis = null;
    };
  }, []);
  return null;
}

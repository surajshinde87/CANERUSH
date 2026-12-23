import Link from "next/link";

export default function BrandMark({ light = false }: { light?: boolean }) {
  return <Link className={"brand-mark" + (light ? " brand-light" : "")} href="/" aria-label="CANERUSH home">
    <svg viewBox="0 0 42 42" aria-hidden="true"><path d="M21 37V8M21 20C12 20 7 15 6 7c8 0 14 4 15 13ZM21 15C24 7 30 4 38 5c-2 8-7 12-17 13ZM21 28C13 27 8 23 7 16c8 0 13 4 14 12ZM21 25c3-7 9-10 16-9-2 7-7 11-16 11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    <span>CANERUSH</span>
  </Link>;
}

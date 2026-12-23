import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, DM_Mono, Manrope } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Barlow_Condensed({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

const title = "CANERUSH: Sweet by Nature. Fresh by Rush.";
const description = "CANERUSH is a sugarcane juice brand concept: the juice-stand classic, reimagined in a 250 ml glass bottle.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | CANERUSH" },
  description,
  openGraph: { siteName: "CANERUSH", type: "website" },
  twitter: { card: "summary" },
};
export const viewport: Viewport = { themeColor: "#f5dc4d" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <SmoothScroll/>
    <SiteHeader/>
    <main id="main">{children}</main>
    <SiteFooter/>
  </body></html>;
}

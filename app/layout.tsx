import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CANERUSH® — Squeeze the Goodness",
  description: "A fresh take on sugarcane. Meet CANERUSH, a modern beverage brand concept.",
  metadataBase: new URL("https://canerush.in"),
  openGraph: { title: "CANERUSH® — Squeeze the Goodness", description: "Freshness has a new rush.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
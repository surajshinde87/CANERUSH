import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://canerush.vercel.app"),
  title: "CANERUSH® — Sweet by Nature. Fresh by Rush.",
  description: "Meet CANERUSH, a modern sugarcane beverage brand concept. Real cane, a fresh point of view and a little extra rush.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "CANERUSH® — Sweet by Nature. Fresh by Rush.",
    description: "A fresh take on sugarcane. Discover the CANERUSH brand experience.",
    url: "https://canerush.vercel.app/",
    siteName: "CANERUSH",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "CANERUSH® — Sweet by Nature. Fresh by Rush.",
    description: "A fresh take on sugarcane. Discover the CANERUSH brand experience."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

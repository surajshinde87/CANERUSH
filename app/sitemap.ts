import type { MetadataRoute } from "next";
import { NAV, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...NAV.map(n => n.href), "/contact"].map(path => ({ url: SITE_URL + path }));
}

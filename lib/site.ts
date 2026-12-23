export const SITE_URL = "https://canerush.vercel.app";
export const CONTACT_EMAIL = "sunpartechnologies@gmail.com";

export const NAV = [
  { href: "/story", label: "Our story" },
  { href: "/sugarcane", label: "Sugarcane" },
  { href: "/process", label: "The process" },
  { href: "/bottle", label: "The bottle" },
  { href: "/flavours", label: "Flavours" },
  { href: "/faq", label: "FAQ" },
] as const;

export type Tint = { light: string; mid: string; deep: string; label: string; ink: string };

/** Juice and label colours, shared by every bottle drawing on the site. */
export const TINTS = {
  original: { light: "#ece58a", mid: "#d3cf55", deep: "#98a838", label: "#f7f2e7", ink: "#143c27" },
  ginger: { light: "#f8d98a", mid: "#e9b44c", deep: "#b97a22", label: "#fff3d9", ink: "#5a2f0c" },
  lime: { light: "#dcf28c", mid: "#a9d64a", deep: "#5f9a2b", label: "#f1fbd9", ink: "#123f24" },
} satisfies Record<string, Tint>;

export type TintName = keyof typeof TINTS;

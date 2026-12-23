import PageMotion from "@/components/PageMotion";

// A template remounts on every navigation, so each page gets its own entrance and fresh scroll triggers.
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageMotion>{children}</PageMotion>;
}


import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GHC 2026 Gallery",
  description:
    "View photos, highlights and memorable moments from GHC 2.0, the Global Hyperloop Competition 2026 hosted by IIT Madras.",

  alternates: {
    canonical: "/gallery/ghc-2026",
  },

  openGraph: {
    title: "GHC 2026 Gallery | Global Hyperloop Competition",
    description:
      "Relive GHC 2.0 through photographs and highlights from the 2026 competition.",
    url: "/gallery/ghc-2026",
  },
};

export default function GHC2026GalleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

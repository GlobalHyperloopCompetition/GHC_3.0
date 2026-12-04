
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GHC 2025 Gallery",
  description:
    "Explore photos and highlights from the Global Hyperloop Competition 2025. Relive the teams, engineering demonstrations and memorable moments from the competition.",

  alternates: {
    canonical: "/gallery/ghc-2025",
  },

  openGraph: {
    title: "GHC 2025 Gallery | Global Hyperloop Competition",
    description:
      "Browse highlights and memorable moments from the Global Hyperloop Competition 2025.",
    url: "/gallery/ghc-2025",
  },
};

export default function GHC2025GalleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}


import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GHC 1.0 – Inaugural Edition",
  description:
    "Explore the inaugural edition of the Global Hyperloop Competition at IIT Madras. Discover the event's history, milestones and contributions to the development of Hyperloop technology.",

  alternates: {
    canonical: "/events/ghc1.0",
  },

  openGraph: {
    title: "GHC 1.0 | Global Hyperloop Competition",
    description:
      "Look back at the inaugural edition of the Global Hyperloop Competition and its milestones.",
    url: "/events/ghc1.0",
  },
};

export default function GHCOneLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

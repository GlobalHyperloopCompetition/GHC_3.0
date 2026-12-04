
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Official Documents & Guidelines",
  description:
    "Access official Global Hyperloop Competition documents, participation guidelines, technical requirements, rules and resources for GHC 3.0 at IIT Madras.",

  alternates: {
    canonical: "/documents",
  },

  openGraph: {
    title: "Official Documents | Global Hyperloop Competition",
    description:
      "Find official competition documents, technical guidelines, rules and resources for GHC 3.0.",
    url: "/documents",
  },
};

export default function DocumentsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

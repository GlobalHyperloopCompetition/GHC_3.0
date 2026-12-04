
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Competition Categories",
  description:
    "Explore the competition categories of GHC 3.0 at IIT Madras. Discover the engineering challenges, Hyperloop technologies and opportunities for student teams to compete internationally.",

  alternates: {
    canonical: "/categories",
  },

  openGraph: {
    title: "Competition Categories | Global Hyperloop Competition",
    description:
      "Explore the engineering categories and challenges at the Global Hyperloop Competition 3.0.",
    url: "/categories",
  },
};

export default function CategoriesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

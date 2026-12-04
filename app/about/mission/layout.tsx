
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Mission",
  description:
    "Discover the mission and vision of the Global Hyperloop Competition at IIT Madras, and how we aim to advance sustainable, high-speed transportation through student innovation and engineering.",

  alternates: {
    canonical: "/about/mission",
  },

  openGraph: {
    title: "Our Mission | Global Hyperloop Competition",
    description:
      "Learn about the vision behind the Global Hyperloop Competition and its mission to advance Hyperloop innovation.",
    url: "/about/mission",
  },
};

export default function MissionLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}


import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the team behind the Global Hyperloop Competition at IIT Madras. Discover the people working together to bring an international Hyperloop engineering competition to life.",

  alternates: {
    canonical: "/about/team",
  },

  openGraph: {
    title: "Our Team | Global Hyperloop Competition",
    description:
      "Meet the organisers and team driving the Global Hyperloop Competition at IIT Madras.",
    url: "/about/team",
  },
};

export default function TeamLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

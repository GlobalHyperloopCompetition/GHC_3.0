
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Activities",
  description:
    "Explore the outreach, initiatives, events and social media activities of the Global Hyperloop Competition at IIT Madras. Stay connected with our community and latest updates.",

  alternates: {
    canonical: "/about/activity",
  },

  openGraph: {
    title: "Our Activities | Global Hyperloop Competition",
    description:
      "Discover the activities, initiatives and community engagement of the Global Hyperloop Competition.",
    url: "/about/activity",
  },
};

export default function ActivityLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

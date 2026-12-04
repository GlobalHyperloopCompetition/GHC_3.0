
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hyperloop Lecture Series",
  description:
    "Explore the Global Hyperloop Competition's lecture series featuring insights, knowledge and discussions on Hyperloop technology, engineering, innovation and the future of sustainable transportation.",

  alternates: {
    canonical: "/events/lecture-series",
  },

  openGraph: {
    title: "Lecture Series | Global Hyperloop Competition",
    description:
      "Discover talks and learning opportunities covering Hyperloop engineering and future transportation technologies.",
    url: "/events/lecture-series",
  },
};

export default function LectureSeriesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

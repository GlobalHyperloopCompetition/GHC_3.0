
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Global Hyperloop Competition team at IIT Madras for queries about GHC 3.0, registrations, partnerships, participation and event-related information.",

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact Us | Global Hyperloop Competition",
    description:
      "Contact the GHC team at IIT Madras for competition, registration and collaboration enquiries.",
    url: "/contact",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

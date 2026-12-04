
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register for GHC 3.0",
  description:
    "Register your team for the Global Hyperloop Competition 3.0 at IIT Madras, taking place January 4–6, 2027. Explore the opportunity to participate in an international Hyperloop engineering competition.",

  alternates: {
    canonical: "/signup",
  },

  openGraph: {
    title: "Register for GHC 3.0 | IIT Madras",
    description:
      "Take part in the Global Hyperloop Competition 3.0 at IIT Madras, January 4–6, 2027.",
    url: "/signup",
  },

  robots: {
    index: false,
    follow: true,
  },
};

export default function SignupLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

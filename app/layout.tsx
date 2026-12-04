
import type { Metadata, Viewport } from "next";
import Providers from "./Provider";
import SessionWraper from "../components/SessionWraper";
import SiteMain from "../components/SiteMain";
import "./globals.css";

import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://ghciitm.com";

const description =
  "The Global Hyperloop Competition at IIT Madras brings together student teams worldwide to design, build and demonstrate innovative Hyperloop technologies. Explore GHC 3.0, competition tracks and event information.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Global Hyperloop Competition 2027 | IIT Madras",
    template: "%s | Global Hyperloop Competition",
  },

  description,

  alternates: {
    canonical: "/",
  },

  keywords: [
    "Global Hyperloop Competition",
    "GHC 3.0",
    "Hyperloop Competition",
    "Hyperloop Engineering",
    "IIT Madras",
    "Student Engineering Competition",
  ],

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Global Hyperloop Competition",
    title: "Global Hyperloop Competition 2027 | IIT Madras",
    description,
    locale: "en_IN",
    images: [
      {
        url: "/home-hero.jpeg",
        width: 1200,
        height: 630,
        alt: "Global Hyperloop Competition at IIT Madras",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Global Hyperloop Competition 2027 | IIT Madras",
    description,
    images: ["/home-hero.jpeg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },

  icons: {
    icon: "/favicon.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0f17",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark bg-[#0b0f17]">
      <body className={inter.className}>
        <SessionWraper>
          <Providers>
            <SiteMain>{children}</SiteMain>
          </Providers>
        </SessionWraper>
      </body>
    </html>
  );
}

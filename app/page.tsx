"use client";

import React from "react";
import { Box } from "@chakra-ui/react";

import Navbar from "../components/Navbar";
import Subscribe from "../components/Subscribe";
import HomeHero from "../components/HomeHeronew";
import Spons from "../components/spons";
import SupportersSection from "@/components/supporters";
import Footer from "../components/Footer";
import Business from "../components/Business";
import FAQ from "../components/FAQ";


const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ghciitm.com/#organization",
      name: "Global Hyperloop Competition",
      alternateName: "GHC",
      url: "https://ghciitm.com",
      description:
        "The Global Hyperloop Competition brings together student teams to advance Hyperloop engineering, research and innovation.",
      parentOrganization: {
        "@type": "EducationalOrganization",
        name: "Indian Institute of Technology Madras",
        alternateName: "IIT Madras",
        url: "https://www.iitm.ac.in",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://ghciitm.com/#website",
      url: "https://ghciitm.com",
      name: "Global Hyperloop Competition",
      publisher: {
        "@id": "https://ghciitm.com/#organization",
      },
      inLanguage: "en-IN",
    },
  ],
};


const Home: React.FC = () => {

  return (
    <Box w="100%" overflowX="hidden">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageSchema),
        }}
      />

      <Navbar />


      {/* HERO GOES UNDER NAVBAR */}
      <HomeHero />

      <Spons />

      <SupportersSection />

      <Business />

      <Subscribe />

      <FAQ />

      <Footer />

    </Box>
  );
};

export default Home;

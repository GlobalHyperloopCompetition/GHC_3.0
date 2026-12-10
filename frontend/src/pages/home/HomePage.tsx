"use client";

import React from "react";
import { Box } from "@chakra-ui/react";

import Navbar from "@/components/layout/Navbar";
import Subscribe from "@/components/sections/home/Subscribe";
import HomeHero from "@/components/sections/home/HomeHero";
import Spons from "@/components/sections/home/Sponsors";
import SupportersSection from "@/components/sections/home/Supporters";
import Footer from "@/components/layout/Footer";
import Business from "@/components/sections/home/Business";
import FAQ from "@/components/sections/home/FAQ";
import { homepageSchema } from "@/constants/homepageSchema";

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

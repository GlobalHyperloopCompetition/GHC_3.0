"use client"
import { Box } from "@chakra-ui/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MissionNdvalues from "@/components/sections/about/MissionAndValues";
import TrackDetails from "@/components/sections/about/TrackDetails";
import { useEffect } from "react";

export default function Simple() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Box maxWidth={"full"} px={0}>
      <Navbar />

      <MissionNdvalues />

      <TrackDetails />

      <Box width={"full"}>
        <Footer />
      </Box>
    </Box>
  );
}

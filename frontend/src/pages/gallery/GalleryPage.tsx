import { Box, Heading, Text, VStack } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ParallaxScroll } from "@/components/ui/ParallaxScroll";

interface GalleryPageProps {
  title: string;
  images: string[];
}

/** Shared template for the /gallery/* routes. */
export default function GalleryPage({ title, images }: GalleryPageProps) {
  return (
    <>
      <Navbar />
      <Box
        px={{ base: 6, md: 12 }}
        pt={{ base: 24, md: 28 }}   // Navbar spacing
        pb={10}
        textAlign="center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <VStack spacing={4}>
            <Heading as="h1" size="2xl" color="gray.100">
              {title}
            </Heading>
            <Text fontSize="lg" color="gray.400" maxW="3xl">
              Take a look at some of the highlights from the event!
            </Text>
          </VStack>
        </motion.div>
      </Box>

      <ParallaxScroll images={images} />
      <Footer />
    </>
  );
}

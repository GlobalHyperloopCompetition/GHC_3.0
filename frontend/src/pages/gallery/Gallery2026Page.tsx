import GalleryPage from "./GalleryPage";
import { ghc2026GalleryImages } from "@/constants/galleryImages";

// The /gallery/ghc-2026 route shows the GHC 2.0 photos under this heading.
export default function Gallery2026Page() {
  return <GalleryPage title="GHC 2.0 Gallery" images={ghc2026GalleryImages} />;
}

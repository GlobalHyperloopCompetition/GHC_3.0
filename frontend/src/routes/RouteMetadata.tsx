import { Helmet } from "react-helmet-async";
import routeMetadata from "./route-metadata.json";

interface MetadataEntry {
  title: string;
  description?: string;
  canonical?: string;
  openGraphTitle?: string;
  openGraphDescription?: string;
  robots?: string;
}

const routeMetadataByPath: Record<string, MetadataEntry> = routeMetadata;

const siteUrl = "https://ghciitm.com";
const defaultMetadata = routeMetadataByPath["/"];

export default function RouteMetadata({ pathname }: { pathname: string }) {
  const metadata = routeMetadataByPath[pathname] ?? defaultMetadata;
  const canonical = metadata.canonical
    ? new URL(metadata.canonical, siteUrl).toString()
    : undefined;
  const ogTitle = metadata.openGraphTitle ?? metadata.title;
  const ogDescription =
    metadata.openGraphDescription ?? metadata.description;

  return (
    <Helmet>
      <title>{metadata.title}</title>
      {metadata.description && (
        <meta name="description" content={metadata.description} />
      )}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Global Hyperloop Competition" />
      <meta property="og:title" content={ogTitle} />
      {ogDescription && (
        <meta property="og:description" content={ogDescription} />
      )}
      <meta property="og:url" content={canonical ?? siteUrl + pathname} />
      {pathname === "/" && (
        <meta property="og:image" content={`${siteUrl}/home-hero.jpeg`} />
      )}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metadata.title} />
      {metadata.description && (
        <meta name="twitter:description" content={metadata.description} />
      )}
      {pathname === "/" && (
        <meta name="twitter:image" content={`${siteUrl}/home-hero.jpeg`} />
      )}
      {metadata.robots && <meta name="robots" content={metadata.robots} />}
    </Helmet>
  );
}

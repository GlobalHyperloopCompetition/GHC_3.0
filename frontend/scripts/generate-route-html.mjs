import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import routeMetadata from "../src/app/routes/route-metadata.json" with { type: "json" };

const frontendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repositoryRoot = path.resolve(frontendRoot, "..");
const outputRoot = path.join(repositoryRoot, "public", "vite");
const template = await readFile(path.join(outputRoot, "index.html"), "utf8");
const siteUrl = "https://ghciitm.com";

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

for (const [route, metadata] of Object.entries(routeMetadata)) {
  const canonical = metadata.canonical
    ? new URL(metadata.canonical, siteUrl).toString()
    : undefined;
  const description =
    metadata.description ?? routeMetadata["/"].description;
  const ogTitle = metadata.openGraphTitle ?? metadata.title;
  const ogDescription =
    metadata.openGraphDescription ?? description;
  const ogUrl = canonical ?? new URL(route, siteUrl).toString();
  const robots = metadata.robots ?? "index, follow";
  const routeHtml = template
    .replace(
      /<title>.*?<\/title>/,
      `<title>${escapeHtml(metadata.title)}</title>`,
    )
    .replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeHtml(ogDescription)}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeHtml(ogTitle)}" />`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${escapeHtml(ogUrl)}" />`,
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`,
    )
    .replace(
      /<meta name="robots" content="[^"]*"\s*\/>/,
      `<meta name="robots" content="${escapeHtml(robots)}" />`,
    );

  const routeDirectory = path.join(
    outputRoot,
    route === "/" ? "" : route.slice(1),
  );
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(path.join(routeDirectory, "index.html"), routeHtml);
}

console.log(`Generated static SEO documents for ${Object.keys(routeMetadata).length} routes.`);

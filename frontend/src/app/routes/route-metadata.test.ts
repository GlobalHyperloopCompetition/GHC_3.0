import { describe, expect, it } from "vitest";
import routeMetadata from "./route-metadata.json";

describe("Vite route metadata", () => {
  it("defines metadata for the public and authenticated route families", () => {
    const metadata = routeMetadata as Record<
      string,
      { title: string; robots?: string }
    >;

    expect(Object.keys(metadata)).toHaveLength(23);
    expect(metadata["/"]?.title).toBe(
      "Global Hyperloop Competition 2027 | IIT Madras",
    );
    expect(metadata["/contact"]?.title).toBe("Contact Us | Global Hyperloop Competition");
    expect(metadata["/dashboard"]?.robots).toBe("noindex, follow");
  });
});

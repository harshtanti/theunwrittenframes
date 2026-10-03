import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Unwritten Frames",
    short_name: "Unwritten",
    description: "Luxury wedding photography & cinematic films.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f2e9",
    theme_color: "#1a1512",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

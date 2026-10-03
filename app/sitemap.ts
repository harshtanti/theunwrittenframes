import type { MetadataRoute } from "next";
import { WEDDINGS } from "@/lib/data";

const BASE = "https://theunwrittenframes.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/real-weddings",
    "/films",
    "/portfolio",
    "/about-us",
    "/contact-us",
    "/testimonials",
    "/job",
  ].map((r) => ({ url: `${BASE}${r || "/"}`, lastModified: new Date() }));
  const weddingRoutes = WEDDINGS.map((w) => ({
    url: `${BASE}/real-weddings/${w.slug}`,
    lastModified: new Date(),
  }));
  return [...staticRoutes, ...weddingRoutes];
}

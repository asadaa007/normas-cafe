import type { MetadataRoute } from "next";

const base = "https://normascafe.com";

/** Live site pages only */
const liveRoutes = [
  "",
  "/about",
  "/menu",
  "/locations",
  "/catering",
  "/gift-cards",
  "/contact",
  "/careers",
  "/gallery",
  "/mailing-list",
  "/shop",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return liveRoutes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}

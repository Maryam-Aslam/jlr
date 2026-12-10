import type { MetadataRoute } from "next";
import { LOCATIONS_NAV } from "@/lib/locations-nav";
import { REDIRECTED_PATHS } from "@/src/data/seo";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://jlrenginespecialists.co.uk";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const rawStaticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/engines`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/models`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/variants`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/cities`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/legal`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/locations`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const staticRoutes: MetadataRoute.Sitemap = rawStaticRoutes.filter(
    (entry) => {
      const pathname = new URL(entry.url).pathname.replace(/\/+$/, "") || "/";
      return !REDIRECTED_PATHS.has(pathname);
    }
  );

  const locationRoutes: MetadataRoute.Sitemap = LOCATIONS_NAV.filter(
    (loc) => !REDIRECTED_PATHS.has(`/locations/${loc.slug}`)
  ).map((loc) => ({
    url: `${SITE_URL}/locations/${loc.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...locationRoutes];
}
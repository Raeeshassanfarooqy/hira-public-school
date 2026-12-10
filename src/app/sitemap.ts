import type { MetadataRoute } from "next";
import { CLASS_PAGES } from "@/data/admissions";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const coreRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/admissions", changeFrequency: "weekly", priority: 0.95 },
    { path: "/academics", changeFrequency: "monthly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.85 },
    { path: "/facilities", changeFrequency: "monthly", priority: 0.85 },
    { path: "/leadership", changeFrequency: "monthly", priority: 0.8 },
    { path: "/vision-mission", changeFrequency: "monthly", priority: 0.75 },
    { path: "/notices", changeFrequency: "weekly", priority: 0.85 },
    { path: "/gallery", changeFrequency: "monthly", priority: 0.75 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
    { path: "/mandatory-disclosure", changeFrequency: "yearly", priority: 0.6 },
  ];

  const staticEntries: MetadataRoute.Sitemap = coreRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const classEntries: MetadataRoute.Sitemap = CLASS_PAGES.map((cls) => ({
    url: `${SITE_URL}/admissions/${cls.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticEntries, ...classEntries];
}

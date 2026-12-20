import type { MetadataRoute } from "next";
import { projects, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/services", priority: 0.8 },
    { path: "/projects", priority: 0.9 },
    { path: "/contact", priority: 0.7 },
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p.path === "/" ? "" : p.path}`, lastModified: now, changeFrequency: "monthly" as const, priority: p.priority })),
    ...projects.map((p) => ({
      url: `${site.url}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      images: [`${site.url}${p.image.src}`],
    })),
  ];
}

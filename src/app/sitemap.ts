import type { MetadataRoute } from "next";
import { navLinks, site } from "@/lib/site";

// Fecha fija: evita usar new Date() (que cambia en cada build) y refleja la última actualización real.
const LAST_UPDATED = "2026-11-30";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = navLinks.map((link) => ({
    url: `${site.url}${link.href === "/" ? "" : link.href}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: link.href === "/" ? 1 : 0.8,
  }));
  pages.push({ url: `${site.url}/privacidad`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.3 });
  return pages;
}

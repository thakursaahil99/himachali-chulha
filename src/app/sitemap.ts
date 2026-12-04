import type { MetadataRoute } from "next";
import { site, navLinks } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map((l) => ({
    url: `${site.url}${l.href === "/" ? "/" : l.href}`,
    changeFrequency: l.href === "/menu" ? "weekly" : "monthly",
    priority: l.href === "/" ? 1 : 0.8,
  }));
}

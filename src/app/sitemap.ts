import type { MetadataRoute } from "next";
import { site, works } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...works.map((w) => ({ url: `${site.url}/works/${w.slug}` }))];
}

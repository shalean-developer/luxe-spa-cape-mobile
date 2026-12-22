import type { MetadataRoute } from "next";
import { POSTS } from "@/content/posts";
import { INDEXED_LOCATIONS } from "@/content/locations";
import { CATEGORIES } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";

/** Only pages meant for search. Held location pages are reachable but left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/services", "/locations", "/gallery", "/about", "/contact", "/booking", "/blog", "/terms",
    ...CATEGORIES.filter((c) => c.page).map((c) => `/services/${c.slug}`),
    ...INDEXED_LOCATIONS.map((l) => `/locations/${l.slug}`),
    ...POSTS.map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((p) => ({ url: absoluteUrl(p) }));
}

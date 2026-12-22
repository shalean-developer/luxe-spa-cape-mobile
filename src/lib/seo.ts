import type { Metadata } from "next";
import { BUSINESS } from "@/content/business";
import { getCanonicalSiteUrl } from "@/lib/siteOrigin";

type PageSeo = { title: string; description: string; path: string; image?: string; noindex?: boolean; article?: boolean };

export function pageMetadata({ title, description, path, image = "/og-image.jpg", noindex, article }: PageSeo): Metadata {
  const url = new URL(path, getCanonicalSiteUrl()).toString();
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: BUSINESS.siteName, locale: "en_ZA", type: article ? "article" : "website", images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const absoluteUrl = (path: string) => new URL(path, getCanonicalSiteUrl()).toString();

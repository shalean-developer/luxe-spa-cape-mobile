import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar } from "@/components/MobileBar";
import { BUSINESS } from "@/content/business";
import { CATEGORIES } from "@/content/services";
import { INDEXED_LOCATIONS } from "@/content/locations";
import { absoluteUrl } from "@/lib/seo";
import { getCanonicalSiteUrl } from "@/lib/siteOrigin";

// Self-hosted so that builds and first paint do not depend on Google Fonts.
const sans = localFont({ src: "../src/fonts/hanken-grotesk-latin-wght-normal.woff2", variable: "--font-sans", weight: "100 900", display: "swap" });
const serif = localFont({ src: "../src/fonts/marcellus-latin-400-normal.woff2", variable: "--font-serif", weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(getCanonicalSiteUrl()),
  title: { default: BUSINESS.siteName, template: `%s | ${BUSINESS.name}` },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  verification: { google: "8RmmQRWM_xWTt3198_6RXjO61xMfGSm5LlYp0Cz31XQ" },
};

export const viewport: Viewport = { themeColor: "#FAF6EE", width: "device-width", initialScale: 1 };

// A mobile business: no street address is published, so none is claimed.
// No rating or review data is included without evidence.
const business = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": absoluteUrl("/#organization"),
  name: BUSINESS.siteName,
  url: getCanonicalSiteUrl(),
  logo: absoluteUrl("/images/rejuvenation-logo.png"),
  image: absoluteUrl("/og-image.jpg"),
  email: BUSINESS.email,
  telephone: BUSINESS.phoneE164,
  description: "Mobile massage, facials and nail treatments at homes, hotels and guest accommodation in Cape Town and selected Winelands areas.",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "18:00" },
  ],
  areaServed: [{ "@type": "City", name: "Cape Town" }, ...INDEXED_LOCATIONS.map((l) => ({ "@type": "Place", name: `${l.name}, Cape Town` }))],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Mobile spa treatments",
    itemListElement: CATEGORIES.map((c) => ({ "@type": "OfferCatalog", name: c.name, url: absoluteUrl(c.page ? `/services/${c.slug}` : `/services#${c.slug}`) })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <JsonLd data={business} />
        <a href="#main" className="sr-only z-50 bg-brand px-5 py-3 text-ivory focus:not-sr-only focus:absolute focus:left-4 focus:top-4">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}

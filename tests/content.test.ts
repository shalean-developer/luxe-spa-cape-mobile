import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config.mjs";
import sitemap from "../app/sitemap";
import { PHOTOS } from "@/content/gallery";
import { LOCATIONS } from "@/content/locations";
import { POSTS } from "@/content/posts";
import { ALL_TREATMENTS, CATEGORIES } from "@/content/services";

const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

describe("content", () => {
  it("keeps noindex headers in step with the location data", async () => {
    const rules = await nextConfig.headers!();
    const held = rules.filter((r) => r.headers.some((h) => h.key === "X-Robots-Tag")).map((r) => r.source).sort();
    expect(held).toEqual(LOCATIONS.filter((l) => !l.indexed).map((l) => `/locations/${l.slug}`).sort());
  });
  it("lists only indexable locations in the sitemap", () => {
    const urls = sitemap().map((u) => u.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const l of LOCATIONS) expect(urls.some((u) => u.endsWith(`/locations/${l.slug}`))).toBe(Boolean(l.indexed));
  });
  it("has unique slugs and valid neighbours", () => {
    const slugs = LOCATIONS.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(27);
    for (const l of LOCATIONS) for (const n of l.near) expect(slugs).toContain(n);
    expect(new Set(ALL_TREATMENTS.map((t) => t.slug)).size).toBe(ALL_TREATMENTS.length);
  });
  it("only uses images that exist", () => {
    for (const src of [...PHOTOS.map((p) => p.src), ...POSTS.map((p) => p.image), ...CATEGORIES.flatMap((c) => (c.page ? [c.page.image] : []))]) expect(fs.existsSync(path.join("public", src)), src).toBe(true);
  });
  it("publishes no unverified claims", () => {
    const files = [...walk("app"), ...walk("src")].filter((f) => /\.tsx?$/.test(f) && !f.includes("terms"));
    const banned = /4\.9|\b500\+|24\/7|certified|organic|five-star|aggregateRating|Rated \d/i;
    for (const f of files) expect(fs.readFileSync(f, "utf8"), f).not.toMatch(banned);
  });
});

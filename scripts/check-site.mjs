/**
 * Crawls a running build and fails on broken pages, links, images or basic SEO faults.
 * Usage: npm run build && npm start, then: npm run check:site [http://localhost:3000]
 */
const base = process.argv[2] ?? "http://localhost:3000";
const seen = new Map(), ids = new Map(), anchors = [], assets = new Set(), titles = new Map(), descriptions = new Map(), problems = [];
const queue = ["/", ...[...(await (await fetch(`${base}/sitemap.xml`)).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)];

while (queue.length) {
  const p = queue.shift();
  if (seen.has(p)) continue;
  const res = await fetch(base + p);
  seen.set(p, res.status);
  if (res.status !== 200) { problems.push(`${p}: HTTP ${res.status}`); continue; }
  const html = (await res.text()).replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, "");
  const say = (m) => problems.push(`${p}: ${m}`);
  const pick = (re) => html.match(re)?.[1];
  ids.set(p, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));

  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) say("needs exactly one h1");
  let level = 0;
  for (const [, h] of html.matchAll(/<h([1-6])[\s>]/g)) { if (+h > level + 1) say(`heading jumps from h${level} to h${h}`); level = +h; }
  const canonical = pick(/<link rel="canonical" href="([^"]+)"/);
  if (!canonical || new URL(canonical).pathname !== p) say(`canonical is ${canonical}`);
  for (const [map, v, name] of [[titles, pick(/<title>(.*?)<\/title>/), "title"], [descriptions, pick(/<meta name="description" content="([^"]*)"/), "description"]]) {
    if (!v) say(`no ${name}`);
    else if (map.has(v)) say(`same ${name} as ${map.get(v)}`);
    else map.set(v, p);
  }
  const plain = (v = "") => v.replace(/&\w+;|&#x?\w+;/g, "x").length;
  if (plain(pick(/<title>(.*?)<\/title>/)) > 65) say("title over 65 characters");
  const d = plain(pick(/<meta name="description" content="([^"]*)"/));
  if (d < 70 || d > 160) say(`description is ${d} characters`);
  for (const property of ["og:title", "og:image", "og:url"]) if (!html.includes(`property="${property}"`)) say(`no ${property}`);
  for (const [img] of html.matchAll(/<img[^>]*>/g)) {
    if (!/\salt="/.test(img)) say("image without alt");
    const src = img.match(/\ssrc="([^"]+)"/)?.[1].replaceAll("&amp;", "&");
    if (src?.startsWith("/")) assets.add(src);
  }
  for (const [, json] of html.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(json); } catch { say("invalid JSON-LD"); }
  for (const [, href] of html.matchAll(/<a[^>]*\shref="([^"]*)"/g)) {
    if (!href || href === "#") say("empty link");
    if (/^(https?:|tel:|mailto:)/.test(href)) continue;
    const u = new URL(href.replaceAll("&amp;", "&"), base + p);
    if (u.hash) anchors.push([p, u.pathname, u.hash.slice(1)]);
    queue.push(u.pathname);
  }
}
for (const [from, to, id] of anchors) if (!ids.get(to)?.has(id)) problems.push(`${from}: no #${id} on ${to}`);
for (const a of [...assets, "/og-image.jpg", "/site.webmanifest", "/favicon.ico", "/robots.txt"]) { const r = await fetch(base + a); if (!r.ok) problems.push(`asset ${a}: HTTP ${r.status}`); }
if ((await fetch(`${base}/no-such-page`)).status !== 404) problems.push("missing pages do not return 404");

console.log(`${seen.size} pages, ${assets.size} images, ${anchors.length} anchors checked`);
if (problems.length) { console.error([...new Set(problems)].join("\n")); process.exit(1); }
console.log("No problems found");

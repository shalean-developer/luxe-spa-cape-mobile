import Link from "next/link";
import { absoluteUrl } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="text-[0.95rem] text-stone">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.label, item: absoluteUrl(i.href) })) }} />
      <ol className="flex flex-wrap gap-x-2">
        {all.map((i, n) => (
          <li key={i.href} className="flex gap-2">
            {n > 0 && <span aria-hidden className="text-gold">/</span>}
            {n === all.length - 1 ? <span aria-current="page">{i.label}</span> : <Link href={i.href} className="link">{i.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

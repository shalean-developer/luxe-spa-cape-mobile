import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { PageIntro } from "@/components/PageIntro";
import { POSTS, postDate } from "@/content/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Guides to At-Home Spa Visits | Rejuvenation Mobile Massage",
  description: "Practical guides to mobile massage and spa treatments at home in Cape Town: what to expect, how to prepare and how to choose.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageIntro title="Guides for a better visit" lead="Short, practical reading before your first treatment at home." crumbs={[{ label: "Guides", href: "/blog" }]} />
      <section className="band" aria-label="Guides">
        <div className="wrap grid gap-12 md:grid-cols-2">
          {POSTS.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
              <div className="relative aspect-[4/3] overflow-hidden"><Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_60%] transition-transform duration-700 group-hover:scale-[1.03]" /></div>
              <h2 className="mt-6 !text-[1.75rem] group-hover:text-bronze">{p.title}</h2>
              <p className="mt-3 text-stone">{p.excerpt}</p>
              <p className="mt-3 text-[0.95rem] text-stone">{postDate(p.date)}</p>
            </Link>
          ))}
        </div>
      </section>
      <ClosingCta />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { ClosingCta } from "./ClosingCta";
import { JsonLd } from "./JsonLd";
import { POSTS, postDate } from "@/content/posts";
import { absoluteUrl } from "@/lib/seo";

export function Article({ slug, children }: { slug: string; children: ReactNode }) {
  const post = POSTS.find((p) => p.slug === slug)!;
  const other = POSTS.find((p) => p.slug !== slug)!;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.description, datePublished: post.date, image: absoluteUrl(post.image), author: { "@id": absoluteUrl("/#organization") }, publisher: { "@id": absoluteUrl("/#organization") }, mainEntityOfPage: absoluteUrl(`/blog/${slug}`) }} />
      <article className="wrap py-10 md:py-16">
        <div className="mx-auto max-w-[46rem]">
          <Breadcrumbs items={[{ label: "Guides", href: "/blog" }, { label: post.seoTitle, href: `/blog/${slug}` }]} />
          <h1 className="mt-6 !text-[clamp(2.1rem,1.5rem+2.2vw,3.2rem)]">{post.title}</h1>
          <p className="mt-5 text-stone"><time dateTime={post.date}>{postDate(post.date)}</time></p>
          <div className="relative my-10 aspect-[16/10] overflow-hidden"><Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 800px) 46rem, 100vw" className="object-cover object-[50%_60%]" /></div>
          <div className="article">{children}</div>
          <p className="mt-12 border-t border-sand pt-6">Read next: <Link href={`/blog/${other.slug}`} className="link">{other.title}</Link></p>
        </div>
      </article>
      <ClosingCta />
    </>
  );
}

import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";

type Props = { title: string; lead: string; crumbs: { label: string; href: string }[]; image?: { src: string; alt: string; position?: string }; children?: ReactNode };

export function PageIntro({ title, lead, crumbs, image, children }: Props) {
  return (
    <section className="bg-champagne">
      <div className={image ? "mx-auto grid max-w-[100rem] lg:min-h-[32rem] lg:grid-cols-2" : ""}>
        <div className={image ? "flex flex-col justify-center px-5 py-10 sm:px-8 md:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14" : "wrap py-10 md:py-16"}>
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 max-w-[18ch] !text-[clamp(2.2rem,1.5rem+2.6vw,3.5rem)]">{title}</h1>
          <p className="lead mt-5 max-w-prose">{lead}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="relative min-h-[17rem] overflow-hidden sm:min-h-[24rem]">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: image.position }} />
          </div>
        )}
      </div>
    </section>
  );
}

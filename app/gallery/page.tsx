import Image from "next/image";
import { ClosingCta } from "@/components/ClosingCta";
import { PageIntro } from "@/components/PageIntro";
import { PHOTOS } from "@/content/gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gallery | Mobile Massage & Spa Setups in Cape Town",
  description: "See what a mobile spa visit looks like: massage tables on a deck, hot stones by the window, and a treatment room made from a quiet corner.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageIntro title="What it looks like at home" lead="A deck, a spare corner, a room with a view. Most spaces work once there is room for a table." crumbs={[{ label: "Gallery", href: "/gallery" }]} />
      <section className="band" aria-label="Photo gallery">
        <div className="wrap gap-6 sm:columns-2 lg:columns-3">
          {PHOTOS.map((p, i) => (
            <figure key={p.src} className="mb-10 break-inside-avoid">
              <Image src={p.src} alt={p.alt} width={p.w} height={p.h} priority={i === 0} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
              <figcaption className="mt-3 text-stone">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <ClosingCta title="Picture it in your place" />
    </>
  );
}

import Image from "next/image";
import { PHOTOS } from "@/content/gallery";

export function PhotoStrip() {
  return (
    <div className="strip mt-10 px-5 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]" role="region" aria-label="Photos" tabIndex={0}>
      {PHOTOS.map((p) => (
        <figure key={p.src} className="shrink-0 snap-center">
          <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 1024px) 50vw, 90vw" className="h-[19rem] w-auto max-w-[82vw] object-cover md:h-[27rem]" />
          <figcaption className="mt-3 text-stone">{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

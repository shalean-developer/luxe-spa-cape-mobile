import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { bookHref, rand, type Treatment } from "@/content/services";

export function TreatmentList({ items }: { items: Treatment[] }) {
  return (
    <ul className="border-t border-sand">
      {items.map((t) => (
        <li key={t.slug} id={t.slug} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-2 border-b border-sand py-6">
          <h3 className="!text-[1.4rem]">{t.name}</h3>
          <p className="price text-xl">{rand(t.price)}</p>
          <p className="max-w-prose text-stone">{t.text}</p>
          <p className="text-right text-stone">{t.minutes} min</p>
          <Link href={bookHref(t.slug)} className="link -my-1 inline-flex min-h-[2.75rem] items-center gap-2 justify-self-start font-medium" aria-label={`Book ${t.name}`}>
            Book this treatment <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

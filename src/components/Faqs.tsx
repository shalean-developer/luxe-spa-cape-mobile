import { Plus } from "lucide-react";
import type { Faq } from "@/content/faqs";
import { JsonLd } from "./JsonLd";

export function Faqs({ items, title = "Good to know", intro, schema = true }: { items: Faq[]; title?: string; intro?: string; schema?: boolean }) {
  return (
    <section className="band" aria-labelledby="faq-title">
      {schema && (
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      )}
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <h2 id="faq-title">{title}</h2>
          {intro && <p className="mt-4 text-stone">{intro}</p>}
        </div>
        <div className="border-t border-sand">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-sand">
              <summary className="flex min-h-[3.5rem] items-center justify-between gap-6 py-5 text-lg font-medium text-charcoal hover:text-bronze">
                {f.q}
                <Plus className="h-5 w-5 shrink-0 text-bronze transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-prose pb-6 text-stone">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ChevronRight } from "lucide-react";

export type Faq = { question: string; answer: string };

/** FAQ list (reference style): grey rounded bars, uppercase questions, navy round chevron. Native <details>. */
export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <div className="space-y-3">
      {items.map((faq, i) => (
        <details key={faq.question} open={i === 0} className="group rounded-[10px] bg-soft px-5 py-5 transition-colors open:bg-white open:shadow-card desk:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-ink uppercase [&::-webkit-details-marker]:hidden desk:text-[17px]">
            {faq.question}
            <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-transform group-open:rotate-90 group-open:bg-base">
              <ChevronRight size={16} />
            </span>
          </summary>
          <p className="mt-4 text-[15px]">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

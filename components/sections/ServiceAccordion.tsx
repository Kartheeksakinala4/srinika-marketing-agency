import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ROUTES } from "@/content/site";

export type ServiceBlock = { title: string; items?: string[]; chips?: string[]; text?: string };
export type ServiceDetail = {
  icon: string;
  title: string;
  description: string;
  accent: "purple" | "green";
  blocks: ServiceBlock[];
  cta: string;
};

/** Expandable service card (native <details>) in the reference card style. */
export function ServiceAccordionCard({ service, index }: { service: ServiceDetail; index: number }) {
  return (
    <details className="group relative overflow-hidden rounded-[10px] border border-line bg-white shadow-card transition-shadow open:shadow-card-hover">
      <summary className="relative cursor-pointer list-none p-7 [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-[10px] bg-base text-[26px] text-white shadow-button">
          {service.icon}
        </span>
        <h4 className="mt-6 text-[20px] leading-[1.35] font-bold uppercase">{service.title}</h4>
        <p className="mt-2 text-[15px]">{service.description}</p>
        <span className="mt-5 inline-flex items-center gap-2 rounded-md bg-soft px-4 py-2 text-[14px] font-medium text-ink transition-colors group-hover:bg-base group-hover:text-white">
          <span className="group-open:hidden">Learn more</span>
          <span className="hidden group-open:inline">Show less</span>
          <ChevronDown aria-hidden size={14} className="transition-transform group-open:rotate-180" />
        </span>
        <span aria-hidden className="text-outline-navy absolute top-5 right-6 text-[56px] leading-none font-bold">
          {String(index + 1).padStart(2, "0")}
        </span>
      </summary>
      <div className="mx-7 mb-7 border-t border-line pt-5">
        {service.blocks.map((b) => (
          <div key={b.title} className="mb-4">
            <p className="text-[13px] font-bold tracking-wide text-ink uppercase">{b.title}</p>
            {b.items && (
              <ul className="mt-1 list-disc pl-5 text-[14px] marker:text-base">
                {b.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
            {b.text && <p className="mt-1 text-[14px]">{b.text}</p>}
            {b.chips && (
              <div className="mt-2 flex flex-wrap gap-2">
                {b.chips.map((c) => (
                  <span key={c} className="rounded-full bg-lavender px-3 py-1 text-[12px] font-medium text-base">
                    {c}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
        <Link href={ROUTES.contact} className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-base px-6 text-[15px] font-semibold text-white transition-colors hover:bg-navy">
          {service.cta}
        </Link>
      </div>
    </details>
  );
}

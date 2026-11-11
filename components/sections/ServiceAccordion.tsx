import Link from "next/link";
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

const accentCls = {
  purple: { icon: "bg-lavender text-violet", link: "text-violet", hover: "hover:border-violet hover:shadow-[0_4px_14px_rgba(124,92,255,0.12)]", cta: "bg-violet" },
  green: { icon: "bg-[#e6f9f0] text-[#2fbf8f]", link: "text-[#2fbf8f]", hover: "hover:border-[#2fbf8f] hover:shadow-[0_4px_14px_rgba(47,191,143,0.12)]", cta: "bg-[#2fbf8f]" },
};

/** Expandable service card (native <details>), recreated from the original Services embed. */
export function ServiceAccordionCard({ service }: { service: ServiceDetail }) {
  const a = accentCls[service.accent];
  return (
    <details className={`group overflow-hidden rounded-xl border border-line bg-card transition-[box-shadow,border-color] duration-150 ${a.hover}`}>
      <summary className="cursor-pointer list-none p-[22px] [&::-webkit-details-marker]:hidden">
        <div aria-hidden className={`mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[10px] text-[20px] ${a.icon}`}>
          {service.icon}
        </div>
        <h4 className="mb-1.5 font-heading text-[16px] leading-[1.3] font-semibold text-navy">{service.title}</h4>
        <p className="mb-[14px] text-[13px] leading-[1.5] text-muted">{service.description}</p>
        <span className={`inline-flex items-center gap-1 text-[13px] font-semibold ${a.link}`}>
          <span className="group-open:hidden">Learn more ↓</span>
          <span className="hidden group-open:inline">Show less ↑</span>
        </span>
      </summary>
      <div className="px-[22px] pb-[22px]">
        <div className="border-t border-[#cfcfd8] pt-4">
          {service.blocks.map((b) => (
            <div key={b.title} className="mb-[14px]">
              <p className="mb-1.5 font-heading text-[11px] font-bold tracking-[0.5px] text-navy uppercase">{b.title}</p>
              {b.items && (
                <ul className="list-disc pl-[17px] text-[12.5px] leading-[1.65] text-[#4a4864]">
                  {b.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              )}
              {b.text && <p className="text-[12.5px] leading-[1.65] text-[#4a4864]">{b.text}</p>}
              {b.chips && (
                <div className="flex flex-wrap gap-[5px]">
                  {b.chips.map((c) => (
                    <span key={c} className="rounded-[10px] bg-white px-[9px] py-[3px] text-[10.5px] font-medium text-muted">
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mt-4">
            <Link
              href={ROUTES.contact}
              className={`block rounded-lg p-[10px] text-center font-heading text-[12.5px] font-semibold text-white ${a.cta} hover:opacity-90`}
            >
              {service.cta}
            </Link>
          </div>
        </div>
      </div>
    </details>
  );
}

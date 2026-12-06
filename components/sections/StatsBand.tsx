import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export type Stat = { value: string; label: string; text?: string; icon: LucideIcon };

/**
 * "Performance in numbers" band (reference style): navy top half with heading,
 * white stat cards overlapping onto the white bottom half, each with an indigo icon circle.
 */
export function StatsBand({ eyebrow, title, stats, action }: { eyebrow: string; title: string; stats: Stat[]; action?: ReactNode }) {
  return (
    <section className="relative">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[62%] bg-navy" />
      <Container className="relative pt-20 pb-16 desk:pt-24 desk:pb-20">
        <div className="flex flex-col gap-6 desk:flex-row desk:items-end desk:justify-between">
          <SectionHeading eyebrow={eyebrow} title={title} align="left" dark titleClassName="max-w-[720px]" />
          {action}
        </div>
        <div className={`mt-20 grid gap-x-6 gap-y-16 sm:grid-cols-2 ${stats.length >= 4 ? "desk:grid-cols-4" : "desk:grid-cols-3"}`}>
          {stats.map((s) => (
            <div key={s.label} className="relative rounded-2xl bg-white px-6 pt-16 pb-8 text-center shadow-card">
              <span aria-hidden className="absolute -top-10 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-[6px] border-white bg-base text-white shadow-button">
                <s.icon size={32} strokeWidth={1.6} />
              </span>
              <p className="text-[48px] leading-[1.2] font-bold text-ink desk:text-[56px]">{s.value}</p>
              <p className="mx-auto mt-3 w-fit rounded-md bg-soft px-4 py-2 text-[14px] font-semibold tracking-wide text-ink uppercase">{s.label}</p>
              {s.text && <p className="mt-4 text-[15px]">{s.text}</p>}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

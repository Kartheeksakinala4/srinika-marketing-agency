import { BarChart3, Lightbulb, Rocket, Target, type LucideIcon } from "lucide-react";

export type ProcessStep = { number: string; title: string; description: string };

const ICONS: LucideIcon[] = [Lightbulb, Rocket, BarChart3, Target];

/**
 * Process steps in the reference's zig-zag layout: indigo icon circle + bordered text box,
 * alternating top/bottom, inside a dashed panel.
 */
export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="rounded-[14px] border border-dashed border-base/40 bg-soft p-6 desk:p-12">
      <ol className={`grid gap-10 md:grid-cols-3 ${steps.length >= 4 ? "desk:grid-cols-4" : ""}`}>
        {steps.map((step, i) => {
          const Icon = ICONS[i % ICONS.length];
          const flip = i % 2 === 1;
          const circle = (
            <div className="relative mx-auto flex h-[116px] w-[116px] items-center justify-center rounded-full bg-white shadow-card">
              <span className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-base text-white">
                <Icon aria-hidden size={36} strokeWidth={1.6} />
              </span>
            </div>
          );
          const box = (
            <div className="relative rounded-[10px] border border-base/40 bg-white px-6 pt-7 pb-6 text-center">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded border border-base/40 bg-white px-2 text-[12px] font-bold text-base">{step.number}</span>
              <h3 className="text-[18px] leading-[1.35] font-bold uppercase desk:text-[19px]">{step.title}</h3>
              <p className="mt-3 text-[15px]">{step.description}</p>
            </div>
          );
          return (
            <li key={step.number} className={`flex flex-col gap-6 ${flip ? "md:flex-col-reverse md:justify-end" : ""}`}>
              {circle}
              {box}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export type ProcessStep = { number: string; title: string; description: string };

/** Numbered process steps with outlined numerals and connector lines (original "Our Process" embed). */
export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="mx-auto grid max-w-[978px] gap-7 px-5 pt-10 desk:px-0 pb-6 md:grid-cols-3 desk:pt-[50px] desk:pb-[50px]">
      {steps.map((step, i) => (
        <li key={step.number} className="relative px-1.5">
          <p aria-hidden className="text-outline-violet mb-[14px] font-heading text-[42px] leading-none font-bold">
            {step.number}
          </p>
          {i < steps.length - 1 && (
            <span aria-hidden className="absolute top-5 -right-[14px] hidden h-0.5 w-7 bg-line md:block" />
          )}
          <h3 className="mb-[10px] font-heading text-[18px] leading-[1.3] font-semibold text-navy">
            <span className="sr-only">Step {step.number}: </span>
            {step.title}
          </h3>
          <p className="text-[15px] leading-[1.65] text-muted">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}

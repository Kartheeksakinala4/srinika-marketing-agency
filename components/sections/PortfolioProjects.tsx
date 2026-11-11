import Image from "next/image";
import projectsData from "@/content/generated/portfolio-projects.json";

type Block = { title: string; text?: string; items?: string[] };
export type PortfolioProject = {
  number: string;
  title: string;
  image: string;
  imageAlt: string;
  client: string;
  location: string;
  duration: string;
  tags: string[];
  blocks: Block[];
};

export const PORTFOLIO_PROJECTS = projectsData as PortfolioProject[];

/** "Websites & Campaigns We've Built" — expandable project cards (native <details>). */
export function PortfolioProjects() {
  return (
    <div className="mx-auto grid max-w-[500px] items-start gap-6 px-5 py-[50px] min-[901px]:max-w-[1140px] min-[901px]:grid-cols-3">
      {PORTFOLIO_PROJECTS.map((p) => (
        <details key={p.number} className="group overflow-hidden rounded-2xl bg-card shadow-[0_4px_20px_rgba(42,36,100,0.08)]">
          <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <div className="aspect-video overflow-hidden bg-[#f7f6fc]">
              <Image src={p.image} alt={p.imageAlt} width={1600} height={760} sizes="(min-width: 901px) 360px, 100vw" className="h-full w-full object-cover" />
            </div>
            <div className="flex items-center gap-3 px-[22px] pt-[22px]">
              <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-heading text-[13.5px] font-bold text-violet">
                {p.number}
              </span>
              <h3 className="font-heading text-[15px] leading-[1.35] font-bold text-navy">{p.title}</h3>
            </div>
            <div className="px-[22px] pt-[14px] pb-[22px] text-center">
              <span className="inline-block rounded-[20px] bg-white px-[18px] py-[7px] font-heading text-[12px] font-semibold text-violet">
                <span className="group-open:hidden">Read More</span>
                <span className="hidden group-open:inline">Show Less</span>
              </span>
            </div>
          </summary>
          <div className="mx-[22px] mb-[22px] border-t border-[#cfcfd8] pt-[18px]">
            <p className="mb-3 text-[12.5px] leading-[1.9] text-muted">
              <strong className="text-navy">Client:</strong> {p.client}
              <br />
              <strong className="text-navy">Location:</strong> {p.location}
              <br />
              <strong className="text-navy">Duration:</strong> {p.duration}
            </p>
            <div className="mb-4 flex flex-wrap gap-[5px]">
              {p.tags.map((t) => (
                <span key={t} className="rounded-[11px] bg-white px-[9px] py-[3px] text-[10.5px] font-medium text-[#534ab7]">
                  {t}
                </span>
              ))}
            </div>
            {p.blocks.map((b) => (
              <div key={b.title} className="mb-3">
                <p className="mb-[5px] font-heading text-[11px] font-semibold tracking-[0.4px] text-navy uppercase">{b.title}</p>
                {b.text && <p className="text-[12.5px] leading-[1.6] text-muted">{b.text}</p>}
                {b.items && (
                  <ul className="list-disc pl-[15px] text-[12.5px] leading-[1.65] text-muted">
                    {b.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

/** Heading used above the projects on the Portfolio page and /landingpage. */
export function PortfolioProjectsHeading() {
  return (
    <div className="text-center">
      <p className="mb-[10px] font-bold tracking-[0.5px] text-violet">Portfolio</p>
      <h2 className="text-navy">Websites &amp; Campaigns We&apos;ve Built</h2>
    </div>
  );
}

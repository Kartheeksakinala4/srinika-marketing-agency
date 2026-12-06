import Image from "next/image";
import { Plus } from "lucide-react";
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

/** "Websites & Campaigns We've Built" — project cards (reference style) with expandable details. */
export function PortfolioProjects() {
  return (
    <div className="grid items-start gap-7 md:grid-cols-2 desk:grid-cols-3">
      {PORTFOLIO_PROJECTS.map((p) => (
        <details key={p.number} className="group overflow-hidden rounded-[14px] bg-white shadow-card transition-shadow hover:shadow-card-hover">
          <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={p.image}
                alt={p.imageAlt}
                width={1600}
                height={760}
                sizes="(min-width: 920px) 380px, 100vw"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 rounded-md bg-base px-3 py-1 text-[13px] font-bold text-white">{p.number}</span>
            </div>
            <div className="flex items-center justify-between gap-4 p-6">
              <h3 className="text-[18px] leading-[1.35] font-bold uppercase">{p.title}</h3>
              <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-transform group-open:rotate-45 group-open:bg-base">
                <Plus size={18} />
              </span>
            </div>
            <span className="sr-only">
              <span className="group-open:hidden">Read More</span>
              <span className="hidden group-open:inline">Show Less</span>
            </span>
          </summary>
          <div className="mx-6 mb-6 border-t border-line pt-5">
            <p className="text-[14px] leading-[1.9]">
              <strong className="text-ink">Client:</strong> {p.client}
              <br />
              <strong className="text-ink">Location:</strong> {p.location}
              <br />
              <strong className="text-ink">Duration:</strong> {p.duration}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-full bg-lavender px-3 py-1 text-[12px] font-medium text-base">
                  {t}
                </span>
              ))}
            </div>
            {p.blocks.map((b) => (
              <div key={b.title} className="mt-4">
                <p className="text-[13px] font-bold tracking-wide text-ink uppercase">{b.title}</p>
                {b.text && <p className="mt-1 text-[14px]">{b.text}</p>}
                {b.items && (
                  <ul className="mt-1 list-disc pl-5 text-[14px] marker:text-base">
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

/** Heading above the projects (Portfolio page and /landingpage). */
export const PORTFOLIO_PROJECTS_HEADING = { eyebrow: "Portfolio", title: "Websites & Campaigns We've Built" };

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlotImage } from "@/components/ui/SlotImage";
import { EXPERTISE } from "@/content/about";
import { IMAGES } from "@/content/images";

/** "Our Expertise" with team photo and specialist role cards (reference "why choose us" layout). */
export function ExpertiseSection() {
  return (
    <section id="team" className="bg-lines bg-soft">
      <Container className="grid items-center gap-12 py-20 desk:grid-cols-2 desk:gap-16 desk:py-28">
        <div>
          <SectionHeading eyebrow={EXPERTISE.eyebrow} title={EXPERTISE.title} align="left" />
          <p className="mt-6">{EXPERTISE.text}</p>
          <h3 className="mt-10 text-[20px] font-bold uppercase">{EXPERTISE.rolesTitle}</h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {EXPERTISE.roles.map((r) => (
              <li key={r.name} className="flex items-center gap-4">
                <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white bg-base text-[22px] text-white shadow-button">
                  {r.icon}
                </span>
                <span className="text-[16px] font-semibold text-ink uppercase">{r.name}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <SlotImage slot={IMAGES.team} sizes="(min-width: 920px) 560px, 90vw" className="aspect-[4/3] w-full rounded-[24px] rounded-tr-[90px] shadow-image" />
          <span aria-hidden className="absolute -bottom-6 -left-6 hidden h-32 w-32 rounded-full border-[14px] border-base/80 desk:block" />
        </div>
      </Container>
    </section>
  );
}

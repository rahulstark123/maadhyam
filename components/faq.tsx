import { Plus } from "lucide-react";
import { FAQ } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Faq() {
  return (
    <section id="faq" className="border-t border-border py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-16 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={FAQ.eyebrow} title={FAQ.title} />
        </div>

        <Reveal delay={100}>
          <div className="divide-y divide-border border-y border-border">
            {FAQ.items.map((item) => (
              <details key={item.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-semibold tracking-[-0.01em] outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-muted transition-transform duration-300 group-open:rotate-45">
                    <Plus className="size-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

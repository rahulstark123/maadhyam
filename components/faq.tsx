import { Plus } from "lucide-react";
import { FAQ } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Faq() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={FAQ.eyebrow} title={FAQ.title} />
        </div>

        <Reveal delay={100}>
          <div className="space-y-4">
            {FAQ.items.map((item) => (
              <details
                key={item.question}
                className="group card-pop rounded-3xl border-2 border-border bg-card p-6 open:border-primary/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-display text-lg font-bold tracking-[-0.01em] outline-offset-4 focus-visible:outline-3 focus-visible:outline-sun [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-tint-lilac text-primary transition-transform duration-300 group-open:rotate-45">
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

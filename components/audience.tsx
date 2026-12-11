import { ArrowRight, Check } from "lucide-react";
import { AUDIENCE } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Audience() {
  return (
    <section id="for-you" className="border-t border-border bg-muted/40 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={AUDIENCE.eyebrow} title={AUDIENCE.title} />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {AUDIENCE.cards.map((card, index) => (
            <Reveal key={card.id} delay={index * 100} className="h-full">
              <article
                className={`flex h-full flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-10 ${
                  card.featured
                    ? "border-white/10 bg-black text-white shadow-xl"
                    : "border-border bg-card text-foreground shadow-sm"
                }`}
              >
                <h3 className="text-2xl font-semibold tracking-[-0.01em]">{card.title}</h3>
                <p className={`mt-3 text-lg leading-relaxed ${card.featured ? "text-zinc-400" : "text-muted-foreground"}`}>
                  {card.body}
                </p>

                <ul className="mt-8 space-y-4">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full ${
                          card.featured ? "bg-white/10 text-white" : "bg-muted text-foreground ring-1 ring-border"
                        }`}
                      >
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                      <span className={card.featured ? "text-zinc-300" : "text-muted-foreground"}>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-10">
                  <a
                    href={card.cta.href}
                    className={`group inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-medium transition-transform hover:-translate-y-0.5 ${
                      card.featured ? "bg-white text-black" : "bg-primary text-primary-foreground"
                    }`}
                  >
                    {card.cta.label}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, Check } from "lucide-react";
import { AUDIENCE } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Audience() {
  return (
    <section id="for-you" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={AUDIENCE.eyebrow} title={AUDIENCE.title} />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {AUDIENCE.cards.map((card, index) => {
            // One solid card for posters, the main action. Earners get a calm outlined card.
            const solid = !card.featured;
            return (
              <Reveal key={card.id} delay={index * 120} className="h-full">
                <article
                  className={`card-pop flex h-full flex-col rounded-[2rem] p-8 sm:p-10 ${
                    solid ? "bg-primary text-white" : "border-2 border-border bg-card text-foreground"
                  }`}
                >
                  <p className={`font-mono text-xs font-bold tracking-widest uppercase ${solid ? "opacity-80" : "text-muted-foreground"}`}>
                    {solid ? "For posters" : "For earners"}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">{card.title}</h3>
                  <p className={`mt-4 text-lg leading-relaxed ${solid ? "opacity-90" : "text-muted-foreground"}`}>{card.body}</p>

                  <ul className="mt-8 space-y-3">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 font-semibold">
                        <span
                          className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full ${
                            solid ? "bg-white/20 text-white" : "bg-tint-lilac text-primary"
                          }`}
                        >
                          <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={card.cta.href}
                    className={`btn-chunky mt-10 inline-flex w-fit items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-bold ${
                      solid ? "bg-sun text-[#1d1640] shadow-[0_5px_0_#c99410]" : "bg-primary text-primary-foreground"
                    }`}
                  >
                    {card.cta.label}
                    <ArrowRight className="size-5" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

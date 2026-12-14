import { MEANING } from "@/data/content";
import { Reveal } from "@/components/reveal";

export function Meaning() {
  return (
    <section id="meaning" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
          <Reveal>
            <span className="inline-flex items-center rounded-full bg-tint-lilac px-3.5 py-1.5 text-xs font-bold tracking-wider text-primary uppercase">
              {MEANING.eyebrow}
            </span>
            <h2 className="mt-5 font-display text-4xl leading-[1.2] font-extrabold tracking-[-0.02em] text-balance sm:text-5xl sm:leading-[1.2]">
              {MEANING.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{MEANING.lead}</p>
          </Reveal>

          <div className="space-y-4">
            {MEANING.points.map((point, index) => (
              <Reveal key={point.title} delay={index * 90}>
                <div className="card-pop flex gap-5 rounded-3xl border-2 border-border bg-card p-6">
                  <span className="mt-1 inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-tint-lilac font-display text-lg font-extrabold text-primary">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{point.label}</p>
                    <p className="mt-1 font-display text-xl font-bold">{point.title}</p>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{point.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

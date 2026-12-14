import { FEATURES } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={FEATURES.eyebrow} title={FEATURES.title} />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.items.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={(index % 3) * 90} className="h-full">
                <article className="card-pop h-full rounded-3xl border-2 border-border bg-card p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-tint-lilac text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-extrabold tracking-[-0.01em]">{feature.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted-foreground">{feature.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

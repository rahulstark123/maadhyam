import { FEATURES } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Features() {
  return (
    <section id="features" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={FEATURES.eyebrow} title={FEATURES.title} />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.items.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={(index % 3) * 80} className="h-full">
                <div className="group flex h-full flex-col bg-background p-8 transition-colors duration-300 hover:bg-muted/50">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-muted ring-1 ring-border transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-8 text-xl font-semibold tracking-[-0.01em]">{feature.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">{feature.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { HOW_IT_WORKS } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={HOW_IT_WORKS.eyebrow} title={HOW_IT_WORKS.title} />

        <ol className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.steps.map((step, index) => (
            <li key={step.number} className="min-w-0">
              <Reveal delay={index * 90} className="h-full">
                <div className="card-pop flex h-full flex-col rounded-3xl border-2 border-border bg-card p-6">
                  <span className="inline-flex h-9 items-center rounded-full bg-tint-lilac px-3.5 font-mono text-sm font-bold text-primary">
                    {step.number}
                  </span>
                  <h3 className="mt-8 font-display text-2xl leading-tight font-extrabold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { HOW_IT_WORKS } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={HOW_IT_WORKS.eyebrow} title={HOW_IT_WORKS.title} />

        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.steps.map((step, index) => (
            <li key={step.number} className="bg-background">
              <Reveal delay={index * 80} className="flex h-full flex-col p-8 lg:p-7">
                <span className="font-mono text-sm text-muted-foreground">{step.number}</span>
                <h3 className="mt-12 text-xl font-semibold tracking-[-0.01em]">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

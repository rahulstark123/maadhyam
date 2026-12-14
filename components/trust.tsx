import { MessageSquareWarning, ShieldCheck, Star, Undo2 } from "lucide-react";
import { TRUST } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const ICONS = [ShieldCheck, Undo2, Star, MessageSquareWarning];

export function Trust() {
  return (
    <section id="trust" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading eyebrow={TRUST.eyebrow} title={TRUST.title} />
          <Reveal>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{TRUST.lead}</p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2">
          {TRUST.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <li key={item.title} className="min-w-0">
                <Reveal delay={index * 80} className="h-full">
                  <div className="card-pop flex h-full gap-6 rounded-3xl border-2 border-border bg-card p-7 sm:p-8">
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-tint-lilac text-primary">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-extrabold tracking-[-0.01em]">{item.title}</h3>
                      <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">{item.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

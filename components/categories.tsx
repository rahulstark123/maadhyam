import { Home, Laptop, ShoppingBag, Sparkles, Truck, type LucideIcon } from "lucide-react";
import { CATEGORY_SECTION } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const ICONS: Record<string, LucideIcon> = { ShoppingBag, Home, Truck, Laptop, Sparkles };

export function Categories() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={CATEGORY_SECTION.eyebrow} title={CATEGORY_SECTION.title} />
          <Reveal delay={120}>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">{CATEGORY_SECTION.lead}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORY_SECTION.items.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Sparkles;
            return (
              <Reveal key={item.title} delay={index * 70} className="h-full">
                <article className="card-pop flex h-full flex-col rounded-3xl border-2 border-border bg-card p-6">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-tint-lilac text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-extrabold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

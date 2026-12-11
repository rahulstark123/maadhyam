import { ArrowRight, Clock, Lock, MapPin } from "lucide-react";
import { HERO } from "@/data/content";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section className="hero-mesh relative isolate overflow-hidden">
      <div className="bg-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 pt-20 pb-24 sm:px-6 sm:pt-28 sm:pb-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur">
              <span className="relative flex size-2">
                <span className="live-ping absolute inline-flex size-full animate-[live-ping_2s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-foreground" />
                <span className="relative inline-flex size-2 rounded-full bg-foreground" />
              </span>
              {HERO.eyebrow}
              <span className="mx-1 h-3 w-px bg-border" aria-hidden="true" />
              <span className="font-medium text-foreground">{HERO.status}</span>
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-8 text-5xl leading-[1.02] font-bold tracking-[-0.03em] sm:text-7xl lg:text-[5.25rem]">
              {HERO.title} <span className="text-gradient">{HERO.accent}</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{HERO.lead}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={HERO.primaryCta.href}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-xl shadow-black/15 transition-transform hover:-translate-y-0.5"
              >
                {HERO.primaryCta.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={HERO.secondaryCta.href}
                className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-background/70 px-7 text-sm font-medium backdrop-blur transition-colors hover:bg-muted"
              >
                {HERO.secondaryCta.label}
              </a>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="size-4" aria-hidden="true" />
              {HERO.note}
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <p className="mb-4 font-mono text-xs tracking-widest text-muted-foreground uppercase">{HERO.exampleLabel}</p>
          <div className="space-y-4">
            {HERO.examples.map((task, index) => (
              <article
                key={task.title}
                className={`rounded-2xl border border-border bg-card p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  index === 1 ? "ml-6 sm:ml-12" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {task.category}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      task.status === "Open" ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground"
                    }`}
                  >
                    {task.status}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-semibold tracking-[-0.01em]">{task.title}</h2>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-4" aria-hidden="true" />
                    {task.distance}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-4" aria-hidden="true" />
                    {task.time}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
                  <span className="text-sm text-muted-foreground">Amount</span>
                  <span className="font-mono text-2xl font-semibold tracking-tight">{task.amount}</span>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

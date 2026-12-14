import { ArrowRight, Clock, MapPin, ShieldCheck } from "lucide-react";
import { HERO } from "@/data/content";
import { Reveal } from "@/components/reveal";

const STICKER_TILTS = ["-rotate-2", "rotate-3"];

export function Hero() {
  return (
    <section className="hero-brand relative isolate overflow-hidden text-white">
      <span className="blob -top-24 -left-20 size-96 bg-pink" aria-hidden="true" />
      <span className="blob -right-24 bottom-0 size-96 bg-sky" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 pt-20 pb-28 sm:px-6 sm:pt-28 sm:pb-36 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold ring-1 ring-white/25 backdrop-blur">
              <span className="relative flex size-2.5">
                <span className="live-ping absolute inline-flex size-full animate-[live-ping_2s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-sun" />
                <span className="relative inline-flex size-2.5 rounded-full bg-sun" />
              </span>
              {HERO.eyebrow}
              <span className="mx-1 h-3.5 w-px bg-white/30" aria-hidden="true" />
              <span className="text-sun">{HERO.status}</span>
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-8 font-display text-[3.25rem] leading-[0.98] font-extrabold tracking-[-0.035em] sm:text-7xl lg:text-[5.5rem]">
              {HERO.title}{" "}
              <span className="squiggle text-sun">{HERO.accent}</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{HERO.lead}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={HERO.primaryCta.href}
                className="btn-chunky group inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-sun px-8 text-base font-bold text-[#1d1640] shadow-[0_5px_0_#c99410] hover:brightness-105"
              >
                {HERO.primaryCta.label}
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={HERO.secondaryCta.href}
                className="inline-flex h-14 items-center justify-center rounded-2xl border-2 border-white/40 bg-white/10 px-8 text-base font-semibold backdrop-blur transition-colors hover:bg-white/20"
              >
                {HERO.secondaryCta.label}
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm font-medium text-white/80">
              <ShieldCheck className="size-4 text-mint" aria-hidden="true" />
              {HERO.note}
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <p className="mb-5 inline-block rounded-full bg-white/15 px-3 py-1 font-mono text-xs font-semibold tracking-widest uppercase">
            {HERO.exampleLabel}
          </p>
          <div className="space-y-6">
            {HERO.examples.map((task, index) => (
              <article
                key={task.title}
                className={`card-pop rounded-3xl bg-white p-6 text-[#1d1640] shadow-[0_18px_40px_-14px_rgb(29_22_64/0.45)] ${
                  index === 1 ? "ml-8 sm:ml-16" : ""
                } ${STICKER_TILTS[index % STICKER_TILTS.length]}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${index === 0 ? "bg-[#d6f7ec] text-[#0b6b52]" : "bg-[#ffe0f0] text-[#9d174d]"}`}>
                    {task.category}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      task.status === "Open" ? "bg-primary text-white" : "bg-sun text-[#1d1640]"
                    }`}
                  >
                    {task.status}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-xl leading-snug font-bold tracking-[-0.01em]">{task.title}</h2>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[#5d5680]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-4 text-coral" aria-hidden="true" />
                    {task.distance}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-4 text-sky" aria-hidden="true" />
                    {task.time}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t-2 border-dashed border-[#eadff9] pt-5">
                  <span className="text-sm font-semibold text-[#5d5680]">You pay</span>
                  <span className="font-mono text-3xl font-bold tracking-tight text-primary">{task.amount}</span>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Wave that eases into the cream page below */}
      <svg className="absolute inset-x-0 -bottom-px w-full text-background" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0,64 C240,8 480,8 720,48 C960,88 1200,88 1440,36 L1440,90 L0,90 Z" />
      </svg>
    </section>
  );
}

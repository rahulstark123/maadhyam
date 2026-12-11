import { MEANING } from "@/data/content";
import { Reveal } from "@/components/reveal";

export function Meaning() {
  return (
    <section id="meaning" className="border-t border-border py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-16 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">{MEANING.eyebrow}</p>
          <h2 className="mt-4 text-3xl leading-[1.25] font-semibold tracking-[-0.01em] text-balance sm:text-5xl sm:leading-[1.2]">
            {MEANING.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{MEANING.lead}</p>
        </Reveal>

        <div className="divide-y divide-border border-y border-border">
          {MEANING.points.map((point, index) => (
            <Reveal key={point.title} delay={index * 100} className="grid gap-3 py-8 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase sm:pt-1">
                {String(index + 1).padStart(2, "0")} · {point.label}
              </span>
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.01em]">{point.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{point.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { CheckCircle2 } from "lucide-react";
import { PREVIEW } from "@/data/content";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const ROWS = [
  { title: "Pick up groceries", meta: "1.2 km · Today 6 PM", amount: "₹250", tag: "Open", tagClass: "bg-primary text-white" },
  { title: "Carry a sofa upstairs", meta: "2.8 km · Sat 10 AM", amount: "₹600", tag: "Picked up", tagClass: "bg-sun text-[#1d1640]" },
  { title: "Set up home Wi-Fi", meta: "0.6 km · Mon 3 PM", amount: "₹400", tag: "Done", tagClass: "bg-tint-mint text-foreground" },
];

export function ProductPreview() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading eyebrow={PREVIEW.eyebrow} title={PREVIEW.title} />
          <Reveal delay={120}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{PREVIEW.lead}</p>
            <ul className="mt-8 space-y-4">
              {PREVIEW.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 font-medium">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-tint-lilac text-primary">
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div aria-label="Preview of the Maadhyam app" role="img" className="float-y relative rounded-[2rem] border-2 border-border bg-card p-5 shadow-2xl shadow-primary/10 sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Your tasks</p>
                <p className="mt-1 font-display text-2xl font-extrabold">3 active</p>
              </div>
              <span className="rounded-2xl bg-tint-lilac px-4 py-2 text-right">
                <span className="block text-[11px] font-bold tracking-wider text-primary uppercase">Held safely</span>
                <span className="font-mono text-lg font-bold text-primary">₹1,250</span>
              </span>
            </div>

            <ul className="mt-6 space-y-3">
              {ROWS.map((row) => (
                <li key={row.title} className="flex items-center justify-between gap-4 rounded-2xl bg-muted p-4 text-foreground">
                  <div className="min-w-0">
                    <p className="truncate font-display font-bold">{row.title}</p>
                    <p className="mt-0.5 text-xs font-medium text-muted-foreground">{row.meta}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <span className="font-mono font-bold">{row.amount}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${row.tagClass}`}>{row.tag}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-[#1d1640] p-5 text-white">
              <p className="text-sm font-semibold text-white/75">Next step</p>
              <p className="mt-1 font-display text-lg font-bold">Confirm the sofa job is done to release ₹600</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

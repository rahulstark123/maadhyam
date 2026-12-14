import { CheckCircle2, Circle, Clock, Siren, Share2, UserPlus } from "lucide-react";
import { PageHeader } from "@/components/app/ui";
import { VERIFICATION_STEPS, type VerificationStep } from "@/lib/community-data";

export const metadata = { title: "Verify and safety" };

const STATUS: Record<VerificationStep["status"], { label: string; icon: typeof CheckCircle2; pill: string }> = {
  verified: { label: "Verified", icon: CheckCircle2, pill: "bg-tint-mint text-foreground" },
  pending: { label: "In review", icon: Clock, pill: "bg-sun text-[#1d1640]" },
  todo: { label: "Not started", icon: Circle, pill: "border-2 border-border text-muted-foreground" },
};

export default function VerifyPage() {
  const score = VERIFICATION_STEPS.filter((s) => s.status === "verified").reduce((sum, s) => sum + s.weight, 0);
  const total = VERIFICATION_STEPS.reduce((sum, s) => sum + s.weight, 0);
  const percent = Math.round((score / total) * 100);

  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Trust" title="Verify and safety" action={<p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Verified people get more tasks and more trust. Your details stay private.</p>} />

      <section aria-label="Trust score" className="relative overflow-hidden rounded-[2rem] bg-[#6d28d9] p-6 text-white shadow-2xl shadow-primary/25 sm:p-10">
        <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
          <div
            className="grid size-36 place-items-center rounded-full"
            style={{ background: `conic-gradient(#ffc83d ${percent * 3.6}deg, rgb(255 255 255 / 0.2) 0deg)` }}
            role="img"
            aria-label={`Trust score ${percent} out of 100`}
          >
            <span className="grid size-28 place-items-center rounded-full bg-[#2a1758]">
              <span className="font-display text-4xl font-extrabold">{percent}</span>
            </span>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold tracking-[-0.02em]">Your trust score</p>
            <p className="mt-2 max-w-md text-base leading-relaxed text-white/85">
              Finish the steps below to reach 100. Each step adds to your score and unlocks more.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 id="steps-heading" className="font-display text-2xl font-extrabold tracking-[-0.02em]">
            Verification steps
          </h2>
          <p className="rounded-2xl bg-muted px-3 py-2 text-xs font-semibold text-muted-foreground">Starts when the backend is live</p>
        </div>
        <ol className="grid gap-4">
          {VERIFICATION_STEPS.map((step) => {
            const meta = STATUS[step.status];
            const Icon = meta.icon;
            return (
              <li key={step.key} className="card-pop flex flex-col gap-4 rounded-3xl border-2 border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-4">
                  <span className={`inline-flex size-12 shrink-0 items-center justify-center rounded-2xl ${step.status === "verified" ? "bg-tint-mint" : "bg-muted"}`}>
                    <Icon className="size-5 text-[#1d1640]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-extrabold">{step.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:shrink-0">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${meta.pill}`}>{meta.label}</span>
                  <span className="rounded-full bg-muted px-2.5 py-1 font-mono text-xs font-bold text-muted-foreground">+{step.weight}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="safety-heading" className="grid gap-5 lg:grid-cols-2">
        <article className="card-pop rounded-3xl border-2 border-border bg-card p-7">
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-tint-lilac text-primary">
            <Share2 className="size-5" aria-hidden="true" />
          </span>
          <h2 id="safety-heading" className="mt-5 font-display text-xl font-extrabold">
            Share my trip
          </h2>
          <p className="mt-2 text-sm leading-relaxed font-medium opacity-85">
            Send your live location and task details to a trusted contact while you are out for a task.
          </p>
        </article>
        <article className="card-pop rounded-3xl border-2 border-border bg-card p-7">
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-tint-lilac text-primary">
            <UserPlus className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-xl font-extrabold">Trusted contacts</h2>
          <p className="mt-2 text-sm leading-relaxed font-medium opacity-85">Add up to three people who can see your task status and location.</p>
        </article>
      </section>

      <section aria-labelledby="emergency-heading" className="flex flex-col gap-4 rounded-3xl border-2 border-coral/40 bg-tint-coral p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex gap-4">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-coral text-white">
            <Siren className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2 id="emergency-heading" className="font-display text-xl font-extrabold">
              In an emergency
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Call local emergency services first. Then share your trip with a trusted contact.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

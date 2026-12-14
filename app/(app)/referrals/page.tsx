import { Gift, Users, Wallet } from "lucide-react";
import { CopyCode } from "@/components/app/copy-code";
import { PageHeader } from "@/components/app/ui";
import { REFERRAL } from "@/lib/community-data";
import { formatRupees } from "@/lib/format";

export const metadata = { title: "Refer and earn" };

export default function ReferralsPage() {
  const steps = [
    { icon: Gift, title: "Share your code", body: "Send your code to a neighbour or friend who needs help or wants to earn." },
    { icon: Users, title: "They join and finish a task", body: "Your friend signs up and completes their first task with Maadhyam." },
    { icon: Wallet, title: "You both earn", body: `You get ${formatRupees(REFERRAL.reward)} when they finish their first task.` },
  ];

  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Invite" title="Refer and earn" />

      <section className="relative overflow-hidden rounded-[2rem] bg-[#6d28d9] p-6 text-white shadow-2xl shadow-primary/25 sm:p-10">
        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">Bring a neighbour, earn together.</p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-white/85">
              Every friend who finishes their first task gives you both a bonus. The more neighbours join, the more local help there is.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-[#1d1640] shadow-xl">
            <p className="text-xs font-bold tracking-widest uppercase text-[#5d5680]">Your code</p>
            <p className="mt-2 font-mono text-2xl font-bold tracking-wider">{REFERRAL.code}</p>
            <div className="mt-5">
              <CopyCode code={REFERRAL.code} />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Your referrals" className="grid grid-cols-2 gap-4">
        <div className="card-pop rounded-3xl border-2 border-border bg-card p-6">
          <p className="text-xs font-bold tracking-wider uppercase opacity-80">Friends joined</p>
          <p className="mt-2 font-mono text-3xl font-bold">{REFERRAL.invited}</p>
        </div>
        <div className="card-pop rounded-3xl border-2 border-border bg-card p-6">
          <p className="text-xs font-bold tracking-wider uppercase opacity-80">Bonus earned</p>
          <p className="mt-2 font-mono text-3xl font-bold">{formatRupees(REFERRAL.earned)}</p>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="space-y-5">
        <h2 id="how-heading" className="font-display text-2xl font-extrabold tracking-[-0.02em]">
          How it works
        </h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className="card-pop rounded-3xl border-2 border-border bg-card p-6">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-tint-lilac text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-5 font-mono text-xs font-bold text-muted-foreground">STEP {i + 1}</p>
                <p className="mt-1 font-display text-lg font-extrabold">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

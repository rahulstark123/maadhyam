"use client";

import { ArrowRight, Check, PartyPopper } from "lucide-react";
import { type FormEvent, useState } from "react";
import { WAITLIST } from "@/data/content";
import { Reveal } from "@/components/reveal";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Waitlist() {
  const [role, setRole] = useState<string>("both");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitting(true);

    // TODO: connect to the backend (Prisma + API route) once it is built.
    // Until then nothing is stored; this only shows the confirmation state.
    await new Promise((resolve) => setTimeout(resolve, 400));

    setSubmitting(false);
    setDone(true);
  }

  return (
    <section id="waitlist" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#6d28d9] px-6 py-16 text-white shadow-2xl shadow-primary/30 sm:px-12 sm:py-20 lg:px-16">

          <div className="relative grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal>
              <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase ring-1 ring-white/25">
                {WAITLIST.eyebrow}
              </span>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.025em] text-balance sm:text-6xl">
                {WAITLIST.title}
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">{WAITLIST.lead}</p>
            </Reveal>

            <Reveal delay={120}>
              {done ? (
                <div role="status" className="rounded-3xl bg-white p-8 text-[#1d1640] shadow-xl sm:p-10">
                  <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-mint">
                    <PartyPopper className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-extrabold tracking-[-0.01em]">{WAITLIST.successTitle}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#5d5680]">{WAITLIST.successBody}</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="rounded-3xl bg-white p-6 text-[#1d1640] shadow-xl sm:p-8">
                  <fieldset>
                    <legend className="text-sm font-bold text-[#1d1640]">I want to</legend>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {WAITLIST.roles.map((option) => {
                        const selected = role === option.value;
                        return (
                          <label
                            key={option.value}
                            className={`flex h-12 cursor-pointer items-center justify-center rounded-2xl border-2 text-sm font-bold transition-all has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sun ${
                              selected
                                ? "border-[#6d28d9] bg-[#6d28d9] text-white shadow-[0_4px_0_#4c1d95]"
                                : "border-[#e9def9] text-[#5d5680] hover:border-primary/50 hover:text-primary"
                            }`}
                          >
                            <input
                              type="radio"
                              name="role"
                              value={option.value}
                              checked={selected}
                              onChange={() => setRole(option.value)}
                              className="sr-only"
                            />
                            {option.label}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-6">
                    <label htmlFor="waitlist-email" className="text-sm font-bold text-[#1d1640]">
                      Email address
                    </label>
                    <input
                      id="waitlist-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={WAITLIST.placeholder}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? "waitlist-error" : undefined}
                      className="mt-2 h-14 w-full rounded-2xl border-2 border-[#e9def9] bg-[#fdfaff] px-5 text-base text-[#1d1640] placeholder:text-[#9b94b8] transition-colors focus:border-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-sun/60"
                    />
                    {error && (
                      <p id="waitlist-error" className="mt-2 text-sm font-semibold text-[#c2410c]">
                        {error}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-chunky group mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#6d28d9] text-base font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? "Joining..." : WAITLIST.cta}
                    {!submitting && <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />}
                  </button>

                  <p className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-[#5d5680]">
                    <Check className="size-3.5 text-mint" aria-hidden="true" />
                    No spam. We only write when your area opens.
                  </p>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowRight, Check } from "lucide-react";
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
    <section id="waitlist" className="relative isolate overflow-hidden bg-black text-white">
      <div
        className="absolute top-0 left-1/2 -z-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-white/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl gap-14 px-4 py-28 sm:px-6 sm:py-36 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <p className="text-sm font-medium tracking-widest text-zinc-400 uppercase">{WAITLIST.eyebrow}</p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-0.02em] text-balance sm:text-6xl">{WAITLIST.title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-400">{WAITLIST.lead}</p>
        </Reveal>

        <Reveal delay={120}>
          {done ? (
            <div role="status" className="rounded-2xl border border-white/10 bg-white/5 p-8 sm:p-10">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white text-black">
                <Check className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.01em]">{WAITLIST.successTitle}</h3>
              <p className="mt-3 text-base leading-relaxed text-zinc-400">{WAITLIST.successBody}</p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-zinc-950/60 p-6 shadow-xl sm:p-8"
            >
              <fieldset>
                <legend className="text-sm font-medium text-zinc-300">I want to</legend>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {WAITLIST.roles.map((option) => {
                    const selected = role === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`flex h-11 cursor-pointer items-center justify-center rounded-full border text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-white ${
                          selected
                            ? "border-white bg-white text-black"
                            : "border-white/15 text-zinc-300 hover:border-white/40"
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
                <label htmlFor="waitlist-email" className="text-sm font-medium text-zinc-300">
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
                  className="mt-2 h-12 w-full rounded-full border border-white/15 bg-black px-5 text-base text-white placeholder:text-zinc-600 transition-colors focus:border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                />
                {error && (
                  <p id="waitlist-error" className="mt-2 text-sm text-red-400">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-black shadow-xl shadow-black/40 transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Joining..." : WAITLIST.cta}
                {!submitting && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
              </button>

              <p className="mt-4 text-center text-xs text-zinc-500">No spam. We only write when your area opens.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

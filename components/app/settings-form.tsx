"use client";

import { useState } from "react";
import { CURRENCIES, LANGUAGES } from "@/lib/community-data";

const TIMEZONES = ["Asia/Kolkata", "Asia/Dubai", "Europe/London", "America/New_York", "Asia/Singapore"];

const NOTIFY = [
  { key: "nearby", label: "New tasks near me", body: "When a task matching my areas and categories is posted." },
  { key: "messages", label: "Messages", body: "When someone sends me a message about a task." },
  { key: "payments", label: "Payments", body: "When money is held, released or withdrawn." },
  { key: "reviews", label: "Reviews", body: "When someone reviews my work." },
  { key: "news", label: "Tips and offers", body: "Occasional updates about Maadhyam. Off by default." },
];

const PRIVACY = [
  { key: "public", label: "Show my profile to others", body: "Your name, area, rating and reviews." },
  { key: "approx", label: "Share approximate location", body: "Only the area is shown, never your exact address." },
  { key: "count", label: "Show my completed tasks", body: "Displayed as a number on your profile." },
];

const SWITCH_ON = "bg-primary";
const SWITCH_OFF = "bg-muted-foreground/30";

function Switch({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      id={id}
      role="switch"
      type="button"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus-visible:outline-3 focus-visible:outline-sun ${checked ? SWITCH_ON : SWITCH_OFF}`}
    >
      <span className={`inline-block size-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );
}

const SELECT = "mt-2 h-12 w-full rounded-2xl border-2 border-border bg-background px-4 text-base font-semibold focus:border-primary focus:outline-none";

export function SettingsForm() {
  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("INR");
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [notify, setNotify] = useState<Record<string, boolean>>({ nearby: true, messages: true, payments: true, reviews: true, news: false });
  const [privacy, setPrivacy] = useState<Record<string, boolean>>({ public: true, approx: true, count: true });
  const [saved, setSaved] = useState(false);

  return (
    <form
      className="space-y-8"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: save to the user record once the backend is connected.
        setSaved(true);
      }}
    >
      <section aria-labelledby="regional-heading" className="card-pop rounded-3xl border-2 border-border bg-card p-6 sm:p-8">
        <h2 id="regional-heading" className="font-display text-xl font-extrabold">
          Language and region
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">Used for text, prices and dates across the app.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="set-language" className="text-sm font-bold">
              Language
            </label>
            <select id="set-language" value={language} onChange={(e) => setLanguage(e.target.value)} className={SELECT}>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="set-currency" className="text-sm font-bold">
              Currency
            </label>
            <select id="set-currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.symbol} {c.code} · {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="set-timezone" className="text-sm font-bold">
              Time zone
            </label>
            <select id="set-timezone" value={timezone} onChange={(e) => setTimezone(e.target.value)} className={SELECT}>
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz.replace("_", " ")}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section aria-labelledby="notify-heading" className="card-pop rounded-3xl border-2 border-border bg-card p-6 sm:p-8">
        <h2 id="notify-heading" className="font-display text-xl font-extrabold">
          Notifications
        </h2>
        <ul className="mt-4 divide-y-2 divide-border">
          {NOTIFY.map((item) => (
            <li key={item.key} className="flex items-center justify-between gap-6 py-4">
              <div>
                <p className="font-bold">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.body}</p>
              </div>
              <Switch id={`notify-${item.key}`} label={item.label} checked={notify[item.key]} onChange={(v) => setNotify((s) => ({ ...s, [item.key]: v }))} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="privacy-heading" className="card-pop rounded-3xl border-2 border-border bg-card p-6 sm:p-8">
        <h2 id="privacy-heading" className="font-display text-xl font-extrabold">
          Privacy and safety
        </h2>
        <ul className="mt-4 divide-y-2 divide-border">
          {PRIVACY.map((item) => (
            <li key={item.key} className="flex items-center justify-between gap-6 py-4">
              <div>
                <p className="font-bold">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.body}</p>
              </div>
              <Switch id={`privacy-${item.key}`} label={item.label} checked={privacy[item.key]} onChange={(v) => setPrivacy((s) => ({ ...s, [item.key]: v }))} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="data-heading" className="rounded-3xl border-2 border-coral/40 bg-tint-coral p-6 sm:p-8">
        <h2 id="data-heading" className="font-display text-xl font-extrabold">
          Your data
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">Download a copy of your tasks, messages and transactions, or close your account.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button type="button" className="inline-flex h-12 items-center justify-center rounded-2xl border-2 border-border bg-card px-5 text-sm font-bold transition-colors hover:border-primary/50">
            Request my data
          </button>
          <button type="button" className="inline-flex h-12 items-center justify-center rounded-2xl border-2 border-coral bg-card px-5 text-sm font-bold text-[#b42318] transition-colors hover:bg-coral hover:text-white">
            Delete account
          </button>
        </div>
      </section>

      <div className="sticky bottom-24 flex flex-col items-start gap-3 rounded-3xl border-2 border-border bg-card/95 p-4 shadow-xl backdrop-blur sm:flex-row sm:items-center sm:justify-between lg:bottom-6">
        {saved ? (
          <p role="status" className="text-sm font-semibold text-muted-foreground">
            Preferences are not saved yet. They will sync once the backend is connected.
          </p>
        ) : (
          <p className="text-sm font-semibold text-muted-foreground">Changes apply when you save.</p>
        )}
        <button type="submit" className="btn-chunky inline-flex h-12 shrink-0 items-center rounded-2xl bg-primary px-7 text-sm font-bold text-primary-foreground">
          Save preferences
        </button>
      </div>
    </form>
  );
}

"use client";

import { ChevronDown, LifeBuoy, Search, Send } from "lucide-react";
import { type FormEvent, useMemo, useState } from "react";
import { HELP_TOPICS } from "@/lib/community-data";

type Topic = (typeof HELP_TOPICS)[number];

export function HelpCenter({ taskOptions }: { taskOptions: { id: string; title: string }[] }) {
  const [query, setQuery] = useState("");
  const [topicId, setTopicId] = useState<string>(HELP_TOPICS[0].id);
  const [concernTask, setConcernTask] = useState(taskOptions[0]?.id ?? "");
  const [concernText, setConcernText] = useState("");
  const [sent, setSent] = useState(false);

  const q = query.trim().toLowerCase();
  const visibleTopics: Topic[] = useMemo(() => {
    if (!q) return HELP_TOPICS.filter((t) => t.id === topicId);
    return HELP_TOPICS.map((t) => ({ ...t, items: t.items.filter((i) => `${i.q} ${i.a}`.toLowerCase().includes(q)) })).filter(
      (t) => t.items.length > 0,
    );
  }, [q, topicId]);

  function onConcern(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (concernText.trim().length < 10) return;
    // TODO: create a support ticket once the backend is connected. Nothing is sent yet.
    setSent(true);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
      <div className="space-y-8">
        <label className="relative block">
          <span className="sr-only">Search help</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-primary" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: refunds, safety, withdrawals"
            className="h-14 w-full rounded-2xl border-2 border-border bg-card pr-4 pl-12 text-base placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-sun/50"
          />
        </label>

        {!q && (
          <div role="tablist" aria-label="Topics" className="flex flex-wrap gap-2">
            {HELP_TOPICS.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={topicId === t.id}
                onClick={() => setTopicId(t.id)}
                className={`h-10 rounded-full border-2 px-4 text-sm font-bold transition-colors ${
                  topicId === t.id ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/50 hover:text-primary"
                }`}
              >
                {t.title}
              </button>
            ))}
          </div>
        )}

        {visibleTopics.length === 0 ? (
          <p className="rounded-3xl border-2 border-dashed border-border p-8 text-center text-muted-foreground">
            No answers match “{query}”. Try another word or raise a concern.
          </p>
        ) : (
          visibleTopics.map((topic) => (
            <section key={topic.id} aria-label={topic.title} className="space-y-3">
              {q && <h2 className="font-display text-lg font-extrabold">{topic.title}</h2>}
              {topic.items.map((item) => (
                <details key={item.q} className="group rounded-3xl border-2 border-border bg-card p-5 open:border-primary/40">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </section>
          ))
        )}
      </div>

      <aside className="card-pop rounded-3xl border-2 border-border bg-card p-6 sm:p-8 lg:sticky lg:top-28">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-coral text-white">
          <LifeBuoy className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-extrabold tracking-[-0.02em]">Raise a concern</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Something went wrong with a task? Tell us what happened. No money is released while we look into it.
        </p>

        {sent ? (
          <div role="status" className="mt-6 rounded-2xl bg-tint-mint p-5 text-foreground">
            <p className="font-display font-bold">Concern noted</p>
            <p className="mt-1 text-sm">This form does not send anything yet. Once support is live, our team will reply within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={onConcern} className="mt-6 space-y-5">
            <div>
              <label htmlFor="concern-task" className="text-sm font-bold">
                Task
              </label>
              <select
                id="concern-task"
                value={concernTask}
                onChange={(e) => setConcernTask(e.target.value)}
                className="mt-2 h-12 w-full rounded-2xl border-2 border-border bg-background px-4 text-base focus:border-primary focus:outline-none"
              >
                {taskOptions.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="concern-text" className="text-sm font-bold">
                What happened?
              </label>
              <textarea
                id="concern-text"
                rows={5}
                value={concernText}
                onChange={(e) => setConcernText(e.target.value)}
                placeholder="At least 10 characters"
                className="mt-2 w-full resize-y rounded-2xl border-2 border-border bg-background px-4 py-3 text-base placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-sun/50"
              />
            </div>
            <button
              type="submit"
              disabled={concernText.trim().length < 10 || !concernTask}
              className="btn-chunky inline-flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-base font-bold text-primary-foreground disabled:opacity-40"
            >
              <Send className="size-4" aria-hidden="true" />
              Send concern
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}

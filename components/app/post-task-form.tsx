"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { CATEGORIES } from "@/lib/mock-data";
import { formatRupees } from "@/lib/format";
import type { CategoryId } from "@/lib/types";

type Values = {
  title: string;
  description: string;
  category: CategoryId;
  area: string;
  when: string; // value of datetime-local, for example 2026-12-12T18:00
  amount: string;
  urgent: boolean;
};

type Errors = Partial<Record<"title" | "description" | "area" | "when" | "amount", string>>;

const MIN_AMOUNT = 50;

const FIELD =
  "mt-2 w-full rounded-2xl border-2 border-border bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-sun/50";

function fieldClass(error?: string) {
  return `${FIELD} h-12 ${error ? "border-red-500" : "border-input"}`;
}

export function PostTaskForm() {
  const [values, setValues] = useState<Values>({
    title: "",
    description: "",
    category: "errand",
    area: "",
    when: "",
    amount: "",
    urgent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const amountNumber = Number(values.amount) || 0;

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function validate(): Errors {
    const next: Errors = {};
    if (values.title.trim().length < 5) next.title = "Give the task a short title, at least 5 characters.";
    if (values.description.trim().length < 20) next.description = "Describe the task in at least 20 characters.";
    if (values.area.trim().length < 3) next.area = "Enter the area or locality.";
    if (!values.when) next.when = "Pick a date and time.";
    if (amountNumber < MIN_AMOUNT) next.amount = `The minimum amount is ${formatRupees(MIN_AMOUNT)}.`;
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    // TODO: create the task and take payment through the API once the backend is built.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubmitting(false);
    setDone(true);
  }

  if (done) {
    return (
      <div role="status" className="rounded-3xl border-2 border-border bg-card p-8 sm:p-10">
        <p className="text-2xl font-semibold tracking-[-0.01em]">Task ready to post</p>
        <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
          Payment and publishing are not connected yet, so nothing has been saved or charged. Once the backend is live, this task
          will appear for people nearby.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/my-tasks" className="inline-flex h-11 items-center btn-chunky rounded-2xl bg-primary px-6 text-sm font-bold text-primary-foreground">
            Go to my tasks
          </Link>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setValues({ title: "", description: "", category: "errand", area: "", when: "", amount: "", urgent: false });
            }}
            className="inline-flex h-11 items-center rounded-full border border-border px-6 text-sm font-medium hover:bg-muted"
          >
            Post another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6 rounded-3xl border-2 border-border bg-card p-6 sm:p-8">
        <div>
          <label htmlFor="title" className="text-sm font-medium">
            Task title
          </label>
          <input
            id="title"
            name="title"
            value={values.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="For example, pick up groceries from the market"
            aria-invalid={errors.title ? true : undefined}
            className={fieldClass(errors.title)}
          />
          {errors.title && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="description" className="text-sm font-medium">
            What needs to be done
          </label>
          <textarea
            id="description"
            name="description"
            rows={5}
            value={values.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="Share the details, anything the helper should bring, and any access they need."
            aria-invalid={errors.description ? true : undefined}
            className={`${FIELD} resize-y py-3 ${errors.description ? "border-red-500" : "border-input"}`}
          />
          {errors.description && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.description}</p>}
        </div>

        <fieldset>
          <legend className="text-sm font-medium">Category</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const selected = values.category === c.id;
              return (
                <label
                  key={c.id}
                  className={`inline-flex h-9 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring ${
                    selected ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <input
                    type="radio"
                    name="category"
                    value={c.id}
                    checked={selected}
                    onChange={() => set("category", c.id)}
                    className="sr-only"
                  />
                  {c.label}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="area" className="text-sm font-medium">
              Area or locality
            </label>
            <input
              id="area"
              name="area"
              value={values.area}
              onChange={(e) => set("area", e.target.value)}
              placeholder="For example, Koramangala 5th Block"
              aria-invalid={errors.area ? true : undefined}
              className={fieldClass(errors.area)}
            />
            {errors.area && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.area}</p>}
          </div>
          <div>
            <label htmlFor="when" className="text-sm font-medium">
              Date and time
            </label>
            <input
              id="when"
              name="when"
              type="datetime-local"
              value={values.when}
              onChange={(e) => set("when", e.target.value)}
              aria-invalid={errors.when ? true : undefined}
              className={fieldClass(errors.when)}
            />
            {errors.when && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.when}</p>}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="amount" className="text-sm font-medium">
              Amount you will pay (₹)
            </label>
            <input
              id="amount"
              name="amount"
              type="number"
              inputMode="numeric"
              min={MIN_AMOUNT}
              step={10}
              value={values.amount}
              onChange={(e) => set("amount", e.target.value)}
              placeholder={String(MIN_AMOUNT)}
              aria-invalid={errors.amount ? true : undefined}
              className={`${fieldClass(errors.amount)} font-mono`}
            />
            {errors.amount && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.amount}</p>}
          </div>
          <label className="flex cursor-pointer items-center gap-3 self-end rounded-2xl border-2 border-border px-4 py-3 sm:h-12">
            <input
              type="checkbox"
              checked={values.urgent}
              onChange={(e) => set("urgent", e.target.checked)}
              className="size-4 accent-black dark:accent-white"
            />
            <span className="text-sm font-medium">Mark as urgent</span>
          </label>
        </div>
      </div>

      <aside className="h-fit space-y-6 rounded-3xl border-2 border-border bg-card p-6 sm:p-8 lg:sticky lg:top-8">
        <div>
          <p className="text-sm text-muted-foreground">You will pay</p>
          <p className="mt-2 font-mono text-4xl font-semibold tracking-tight">{formatRupees(amountNumber)}</p>
        </div>
        <ul className="space-y-3 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
          <li>The amount is held safely once the task is posted.</li>
          <li>The helper is paid only after you confirm the work is done.</li>
          <li>If you cancel before someone accepts, the held amount comes back to you.</li>
        </ul>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 w-full items-center justify-center btn-chunky rounded-2xl bg-primary px-7 text-base font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? "Posting..." : "Post task"}
        </button>
      </aside>
    </form>
  );
}

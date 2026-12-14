import Link from "next/link";
import type { ReactNode } from "react";
import { MapPin, Clock, Star } from "lucide-react";
import type { Task, TaskStatus } from "@/lib/types";
import { STATUS_META, CATEGORIES } from "@/lib/mock-data";
import { formatDateTime, formatDistance, formatRupees } from "@/lib/format";

/* Small shared pieces for the signed-in screens. */

const TONE_CLASS: Record<"open" | "active" | "done" | "muted", string> = {
  open: "bg-primary text-primary-foreground",
  active: "bg-sun text-[#1d1640]",
  done: "bg-mint text-[#1d1640]",
  muted: "border-2 border-border text-muted-foreground",
};

export function StatusBadge({ status }: { status: TaskStatus }) {
  const meta = STATUS_META[status];
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${TONE_CLASS[meta.tone]}`}>
      {meta.label}
    </span>
  );
}

export function PageHeader({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <span className="inline-flex rounded-full bg-tint-lilac px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-balance sm:text-5xl">{title}</h1>
      </div>
      {action}
    </div>
  );
}

/* One filled card for the key number, the rest stay calm and neutral. */
const STAT_TONE: Record<"primary" | "plain", string> = {
  primary: "bg-[#6d28d9] text-white",
  plain: "border-2 border-border bg-card text-foreground",
};

export function StatCard({
  label,
  value,
  hint,
  tone = "primary",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: keyof typeof STAT_TONE;
}) {
  return (
    <div className={`card-pop rounded-3xl p-5 shadow-[0_6px_0_-2px_rgb(29_22_64/0.12)] sm:p-6 ${STAT_TONE[tone]}`}>
      <p className="text-sm font-bold opacity-90">{label}</p>
      <p className="mt-3 font-mono text-2xl font-bold tracking-tight sm:text-3xl">{value}</p>
      {hint && <p className="mt-2 text-xs font-semibold opacity-75">{hint}</p>}
    </div>
  );
}

/* `subtitle` says who the other person is, for example "Posted by Meera Iyer" or "Helper: Meera Iyer". */
export function TaskCard({ task, subtitle }: { task: Task; subtitle?: string }) {
  const categoryIndex = Math.max(0, CATEGORIES.findIndex((c) => c.id === task.category));
  const category = CATEGORIES[categoryIndex]?.label ?? "Other";
  return (
    <Link
      href={`/tasks/${task.id}`}
      className="card-pop group flex h-full flex-col gap-4 rounded-3xl border-2 border-border bg-card p-6 hover:border-primary/40 focus-visible:outline-3 focus-visible:outline-sun"
    >
      <div className="flex items-center justify-between gap-3">
        <span className={`rounded-full px-3 py-1 text-xs font-bold text-foreground bg-muted`}>
          {category}
        </span>
        <div className="flex items-center gap-2">
          {task.urgent && (
            <span className="rounded-full bg-coral px-2.5 py-1 text-[0.6875rem] font-bold tracking-wider text-white uppercase">Urgent</span>
          )}
          <StatusBadge status={task.status} />
        </div>
      </div>

      <div>
        <h3 className="font-display text-xl font-extrabold tracking-[-0.01em] group-hover:text-primary">{task.title}</h3>
        {subtitle && <p className="mt-1 text-sm font-medium text-muted-foreground">{subtitle}</p>}
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="size-4 text-muted-foreground" aria-hidden="true" />
          {formatDistance(task.distanceKm)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-4 text-muted-foreground" aria-hidden="true" />
          {formatDateTime(task.scheduledAt)}
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between border-t-2 border-dashed border-border pt-4">
        <span className="text-sm font-semibold text-muted-foreground">Amount</span>
        <span className="font-mono text-xl font-bold tracking-tight text-primary">{formatRupees(task.amount)}</span>
      </div>
    </Link>
  );
}

export function RatingLine({ rating, count }: { rating: number; count: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-tint-sun px-3 py-1 text-sm font-bold text-foreground">
      <Star className="size-4 fill-current" aria-hidden="true" />
      {rating.toFixed(1)} · {count} tasks
    </span>
  );
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-primary/30 bg-tint-lilac/60 p-10 text-center">
      <p className="font-display text-xl font-extrabold">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{body}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="btn-chunky inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-bold text-primary-foreground"
    >
      {children}
    </Link>
  );
}

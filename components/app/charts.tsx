import type { ReactNode } from "react";
import { formatRupees } from "@/lib/format";
import { STATUS_META } from "@/lib/mock-data";
import type { TaskStatus } from "@/lib/types";

/*
 * Dashboard charts. Plain HTML and CSS, so they follow the theme tokens in light and dark mode
 * and need no chart library. Colour is one grey ramp (foreground, muted-foreground, muted), which
 * keeps the brand black-and-white. Every bar has a hover tooltip, and every chart has a
 * visually hidden table with the same numbers for screen readers.
 */

/* Round a maximum up to a readable axis value: 1, 2, 2.5, 5 or 10 times a power of ten. */
function niceMax(value: number): number {
  if (value <= 0) return 100;
  const power = 10 ** Math.floor(Math.log10(value));
  const steps = [1, 2, 2.5, 5, 10];
  const step = steps.find((s) => s * power >= value) ?? 10;
  return step * power;
}

/* Label every third day, and always the last one, without letting the last two collide. */
function labelIndex(i: number, count: number): boolean {
  if (i === count - 1) return true;
  return i % 3 === 0 && i < count - 2;
}

function compactRupees(value: number): string {
  return value >= 1000 ? `₹${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k` : `₹${value}`;
}

function Tooltip({ children, bottom }: { children: ReactNode; bottom: string }) {
  return (
    <span
      className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-lg bg-foreground px-2.5 py-1.5 text-xs whitespace-nowrap text-background opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
      style={{ bottom }}
      role="presentation"
    >
      {children}
    </span>
  );
}

/* ---------- Earnings: one value per day ---------- */

export function EarningsChart({ days, total }: { days: { label: string; value: number }[]; total: number }) {
  const max = niceMax(Math.max(...days.map((d) => d.value), 1));
  const ticks = [max, max / 2, 0];

  return (
    <figure aria-label="Earnings for the last 14 days" className="flex h-full flex-col rounded-3xl border-2 border-border bg-card p-6 shadow-sm">
      <figcaption>
        <p className="text-sm text-muted-foreground">Earnings, last 14 days</p>
        <p className="mt-1 font-mono text-2xl font-semibold tracking-tight">{formatRupees(total)}</p>
      </figcaption>

      <div className="mt-6 flex flex-1 gap-3">
        <div className="flex flex-col justify-between pb-7 text-right font-mono text-[10px] text-muted-foreground">
          {ticks.map((t) => (
            <span key={t}>{compactRupees(t)}</span>
          ))}
        </div>

        <div className="relative flex min-h-48 flex-1 items-end gap-1.5 pb-7 sm:gap-2">
          {/* Recessive gridlines at 0, half and full scale */}
          <div className="pointer-events-none absolute inset-x-0 top-0 bottom-7" aria-hidden="true">
            <span className="absolute inset-x-0 top-0 border-t border-dashed border-border" />
            <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-border" />
            <span className="absolute inset-x-0 bottom-0 border-t border-border" />
          </div>

          {days.map((d, i) => {
            const height = (d.value / max) * 100;
            const showLabel = labelIndex(i, days.length);
            return (
              <div key={d.label + i} tabIndex={0} className="group relative flex h-full flex-1 flex-col justify-end outline-none focus-visible:ring-2 focus-visible:ring-ring/40 rounded-md">
                <div
                  className={`w-full rounded-t-lg transition-all ${d.value > 0 ? "bg-primary group-hover:opacity-80" : "bg-muted"}`}
                  style={{ height: d.value > 0 ? `${Math.max(height, 3)}%` : "3px" }}
                />
                <Tooltip bottom={`calc(${d.value > 0 ? height : 0}% + 0.75rem)`}>
                  {d.label}: <strong className="font-semibold">{formatRupees(d.value)}</strong>
                </Tooltip>
                {showLabel && <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-[10px] whitespace-nowrap text-muted-foreground">{d.label}</span>}
              </div>
            );
          })}
        </div>
      </div>

      <table className="sr-only">
        <caption>Earnings per day, last 14 days</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Earned</th>
          </tr>
        </thead>
        <tbody>
          {days.map((d) => (
            <tr key={d.label}>
              <td>{d.label}</td>
              <td>{formatRupees(d.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/* ---------- Activity: two series per day, clustered ---------- */

export function ActivityChart({ days }: { days: { label: string; posted: number; accepted: number }[] }) {
  const max = niceMax(Math.max(...days.flatMap((d) => [d.posted, d.accepted]), 1));
  const ticks = [max, max / 2, 0];

  return (
    <figure aria-label="Tasks posted and accepted per day" className="flex h-full flex-col rounded-3xl border-2 border-border bg-card p-6 shadow-sm">
      <figcaption className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Activity, last 14 days</p>
          <p className="mt-1 text-base font-medium">Tasks you posted and accepted</p>
        </div>
        <ul className="flex items-center gap-4 text-xs text-muted-foreground" aria-label="Legend">
          <li className="inline-flex items-center gap-2">
            <span className="size-2.5 rounded-sm bg-primary" aria-hidden="true" />
            Posted
          </li>
          <li className="inline-flex items-center gap-2">
            <span className="size-2.5 rounded-sm bg-sun" aria-hidden="true" />
            Accepted
          </li>
        </ul>
      </figcaption>

      <div className="mt-6 flex flex-1 gap-3">
        <div className="flex flex-col justify-between pb-7 text-right font-mono text-[10px] text-muted-foreground">
          {ticks.map((t) => (
            <span key={t}>{Math.round(t)}</span>
          ))}
        </div>

        <div className="relative flex min-h-48 flex-1 items-end gap-1 pb-7 sm:gap-1.5">
          <div className="pointer-events-none absolute inset-x-0 top-0 bottom-7" aria-hidden="true">
            <span className="absolute inset-x-0 top-0 border-t border-dashed border-border" />
            <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-border" />
            <span className="absolute inset-x-0 bottom-0 border-t border-border" />
          </div>

          {days.map((d, i) => {
            const showLabel = labelIndex(i, days.length);
            const postedH = (d.posted / max) * 100;
            const acceptedH = (d.accepted / max) * 100;
            return (
              <div key={d.label + i} tabIndex={0} className="group relative flex h-full flex-1 items-end justify-center gap-0.5 outline-none focus-visible:ring-2 focus-visible:ring-ring/40 rounded-md">
                <div
                  className="w-1/2 max-w-3 rounded-t-md bg-primary transition-opacity group-hover:opacity-80"
                  style={{ height: d.posted > 0 ? `${Math.max(postedH, 3)}%` : "0px" }}
                />
                <div
                  className="w-1/2 max-w-3 rounded-t-md bg-sun transition-opacity group-hover:opacity-80"
                  style={{ height: d.accepted > 0 ? `${Math.max(acceptedH, 3)}%` : "0px" }}
                />
                <Tooltip bottom={`calc(${Math.max(postedH, acceptedH)}% + 0.75rem)`}>
                  {d.label}: posted <strong className="font-semibold">{d.posted}</strong>, accepted <strong className="font-semibold">{d.accepted}</strong>
                </Tooltip>
                {showLabel && <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-[10px] whitespace-nowrap text-muted-foreground">{d.label}</span>}
              </div>
            );
          })}
        </div>
      </div>

      <table className="sr-only">
        <caption>Tasks posted and accepted per day, last 14 days</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Posted</th>
            <th scope="col">Accepted</th>
          </tr>
        </thead>
        <tbody>
          {days.map((d) => (
            <tr key={d.label}>
              <td>{d.label}</td>
              <td>{d.posted}</td>
              <td>{d.accepted}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/* ---------- Status: one bar per status, horizontal ---------- */

export function StatusChart({ rows }: { rows: { status: TaskStatus; count: number }[] }) {
  const total = rows.reduce((sum, r) => sum + r.count, 0);
  const max = Math.max(...rows.map((r) => r.count), 1);

  return (
    <figure aria-label="Your tasks by status" className="flex h-full flex-col rounded-3xl border-2 border-border bg-card p-6 shadow-sm">
      <figcaption className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Your tasks by status</p>
          <p className="mt-1 font-mono text-2xl font-semibold tracking-tight">{total}</p>
        </div>
        <span className="text-xs text-muted-foreground">posted and accepted</span>
      </figcaption>

      <ul className="mt-6 flex-1 space-y-4">
        {rows.map((row) => {
          const meta = STATUS_META[row.status];
          const width = (row.count / max) * 100;
          return (
            <li key={row.status} className="group">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{meta.label}</span>
                <span className="font-mono font-semibold">{row.count}</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-muted" role="presentation">
                <div
                  className="h-full rounded-full bg-primary transition-opacity group-hover:opacity-80"
                  style={{ width: row.count > 0 ? `${Math.max(width, 4)}%` : "0%" }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <table className="sr-only">
        <caption>Your tasks by status</caption>
        <thead>
          <tr>
            <th scope="col">Status</th>
            <th scope="col">Tasks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.status}>
              <td>{STATUS_META[r.status].label}</td>
              <td>{r.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

import { CURRENT_USER_ID, getAcceptedTasks, getPostedTasks, getTransactions } from "@/lib/mock-data";
import type { TaskStatus } from "@/lib/types";

/*
 * Chart data for the dashboard. Dates are built from the calendar day in India time,
 * so the server and the browser agree on every label. "Today" is fixed to the mock date
 * so the output never depends on when the page is rendered.
 */

const TODAY_UTC = Date.UTC(2026, 11, 11); // 11 Dec 2026, the mock "today"
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = 14;

export type DayKey = string; // YYYY-MM-DD in India time

function dayKey(ms: number): DayKey {
  const d = new Date(ms);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function dayLabel(ms: number): string {
  const d = new Date(ms);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

/** The last 14 calendar days, oldest first. */
function lastDays(): { key: DayKey; label: string }[] {
  return Array.from({ length: DAYS }, (_, i) => {
    const ms = TODAY_UTC - (DAYS - 1 - i) * 86_400_000;
    return { key: dayKey(ms), label: dayLabel(ms) };
  });
}

export function getEarningsSeries(userId: string = CURRENT_USER_ID) {
  void userId; // single-user mock for now; kept so the Prisma query can take the user later
  const byDay = new Map<DayKey, number>();
  for (const tx of getTransactions()) {
    if (tx.type !== "release" && tx.type !== "credit") continue;
    const key = tx.date.slice(0, 10);
    byDay.set(key, (byDay.get(key) ?? 0) + tx.amount);
  }
  const days = lastDays().map((d) => ({ label: d.label, value: byDay.get(d.key) ?? 0 }));
  return {
    days,
    total: days.reduce((sum, d) => sum + d.value, 0),
  };
}

/*
 * Posted and accepted tasks per day. The mock tasks are too few to show a trend, so this is
 * sample history. Replace it with a query on task.postedAt and an accepted-at timestamp later.
 */
const SAMPLE_POSTED = [0, 1, 0, 2, 0, 1, 0, 0, 1, 2, 0, 1, 1, 0];
const SAMPLE_ACCEPTED = [1, 0, 1, 0, 2, 0, 1, 1, 0, 0, 1, 0, 1, 0];

export function getActivitySeries() {
  const days = lastDays().map((d, i) => ({
    label: d.label,
    posted: SAMPLE_POSTED[i] ?? 0,
    accepted: SAMPLE_ACCEPTED[i] ?? 0,
  }));
  return days;
}

const STATUS_ORDER: TaskStatus[] = ["open", "accepted", "submitted", "completed", "cancelled"];

/** Counts of my tasks (posted or accepted) by status, in workflow order. */
export function getStatusBreakdown(userId: string = CURRENT_USER_ID) {
  const mine = [...getPostedTasks(userId), ...getAcceptedTasks(userId)];
  return STATUS_ORDER.map((status) => ({
    status,
    count: mine.filter((t) => t.status === status).length,
  }));
}

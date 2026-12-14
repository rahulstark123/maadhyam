import type { CategoryId, Task } from "@/lib/types";

/* Filter and sort rules for the Browse page. Pure functions, so they are easy to test and reuse. */

export type DateRange = "any" | "today" | "tomorrow" | "week";
export type SortKey = "nearest" | "amount" | "soonest";

export type Filters = {
  query: string;
  category: CategoryId | "all";
  maxKm: number; // 0 means any distance
  minAmount: number; // 0 means any amount
  date: DateRange;
  urgentOnly: boolean;
  sort: SortKey;
};

export const DEFAULT_FILTERS: Filters = {
  query: "",
  category: "all",
  maxKm: 0,
  minAmount: 0,
  date: "any",
  urgentOnly: false,
  sort: "nearest",
};

export const DISTANCE_OPTIONS = [
  { value: 0, label: "Any" },
  { value: 1, label: "1 km" },
  { value: 3, label: "3 km" },
  { value: 5, label: "5 km" },
  { value: 10, label: "10 km" },
];

export const AMOUNT_OPTIONS = [
  { value: 0, label: "Any" },
  { value: 100, label: "₹100+" },
  { value: 250, label: "₹250+" },
  { value: 500, label: "₹500+" },
];

export const DATE_OPTIONS: { value: DateRange; label: string }[] = [
  { value: "any", label: "Any day" },
  { value: "today", label: "Today" },
  { value: "tomorrow", label: "Tomorrow" },
  { value: "week", label: "Next 7 days" },
];

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "nearest", label: "Nearest first" },
  { value: "amount", label: "Highest amount" },
  { value: "soonest", label: "Soonest" },
];

/* "Today" in the mock data. The real app will use the current date in India time. */
const TODAY_KEY = "2026-12-11";
const TOMORROW_KEY = "2026-12-12";
const WEEK_END_KEY = "2026-12-18";

/* The calendar day (YYYY-MM-DD) a task is scheduled for, in India time. */
function scheduledDay(task: Task): string {
  return task.scheduledAt.slice(0, 10);
}

export function applyFilters(tasks: Task[], f: Filters): Task[] {
  const q = f.query.trim().toLowerCase();

  const filtered = tasks.filter((t) => {
    if (f.category !== "all" && t.category !== f.category) return false;
    if (f.maxKm > 0 && t.distanceKm > f.maxKm) return false;
    if (f.minAmount > 0 && t.amount < f.minAmount) return false;
    if (f.urgentOnly && !t.urgent) return false;

    const day = scheduledDay(t);
    if (f.date === "today" && day !== TODAY_KEY) return false;
    if (f.date === "tomorrow" && day !== TOMORROW_KEY) return false;
    if (f.date === "week" && (day < TODAY_KEY || day > WEEK_END_KEY)) return false;

    if (q && !`${t.title} ${t.description} ${t.area}`.toLowerCase().includes(q)) return false;
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (f.sort === "amount") return b.amount - a.amount;
    if (f.sort === "soonest") return a.scheduledAt.localeCompare(b.scheduledAt);
    return a.distanceKm - b.distanceKm;
  });
}

export type ActiveChip = { key: keyof Filters; label: string };

/* The filters that differ from the default, as removable chips. */
export function activeChips(f: Filters, categoryLabel: (id: CategoryId) => string): ActiveChip[] {
  const chips: ActiveChip[] = [];
  if (f.query.trim()) chips.push({ key: "query", label: `“${f.query.trim()}”` });
  if (f.category !== "all") chips.push({ key: "category", label: categoryLabel(f.category) });
  if (f.maxKm > 0) chips.push({ key: "maxKm", label: `Within ${f.maxKm} km` });
  if (f.minAmount > 0) chips.push({ key: "minAmount", label: `₹${f.minAmount}+` });
  if (f.date !== "any") chips.push({ key: "date", label: DATE_OPTIONS.find((d) => d.value === f.date)?.label ?? "Date" });
  if (f.urgentOnly) chips.push({ key: "urgentOnly", label: "Urgent only" });
  return chips;
}

/* Clear one filter by key, returning the rest unchanged. */
export function clearFilter(f: Filters, key: keyof Filters): Filters {
  return { ...f, [key]: DEFAULT_FILTERS[key] };
}

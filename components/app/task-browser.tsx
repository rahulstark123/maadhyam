"use client";

import { ArrowRight, MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { EmptyState, StatusBadge, TaskCard } from "@/components/app/ui";
import { CATEGORIES } from "@/lib/mock-data";
import { formatDistance, formatRupees } from "@/lib/format";
import {
  activeChips,
  AMOUNT_OPTIONS,
  applyFilters,
  clearFilter,
  DATE_OPTIONS,
  DEFAULT_FILTERS,
  DISTANCE_OPTIONS,
  type Filters,
  SORT_OPTIONS,
} from "@/lib/task-filters";
import type { CategoryId, Task } from "@/lib/types";

type Mobile = "list" | "map";

// Leaflet touches `window` when it loads, so the map is rendered only in the browser.
const TaskMap = dynamic(() => import("@/components/app/task-map").then((m) => m.TaskMap), {
  ssr: false,
  loading: () => <div className="h-[420px] w-full animate-pulse rounded-3xl border-2 border-border bg-muted sm:h-[520px]" aria-hidden="true" />,
});

const CHIP =
  "inline-flex h-9 items-center rounded-full border-2 px-4 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-sun";
const CHIP_ON = "border-primary bg-primary text-primary-foreground";
const CHIP_OFF = "border-border text-muted-foreground hover:border-primary/50 hover:text-primary";

function ChipGroup<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button key={String(o.value)} type="button" aria-pressed={on} onClick={() => onChange(o.value)} className={`${CHIP} ${on ? CHIP_ON : CHIP_OFF}`}>
            {o.label}
            {o.count !== undefined && <span className={`ml-2 font-mono text-xs ${on ? "opacity-80" : "opacity-60"}`}>{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function TaskBrowser({ tasks, posterNames }: { tasks: Task[]; posterNames: Record<string, string> }) {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobile, setMobile] = useState<Mobile>("list");
  const dialogRef = useRef<HTMLDialogElement>(null);

  const results = useMemo(() => applyFilters(tasks, filters), [tasks, filters]);

  // Counts shown on category chips, based on the open tasks (before the other filters).
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    tasks.forEach((t) => {
      counts[t.category] = (counts[t.category] ?? 0) + 1;
    });
    return counts;
  }, [tasks]);

  // Filters set in the dialog. Search and sort stay on the page, so they are not counted here.
  const activeCount =
    (filters.category !== "all" ? 1 : 0) +
    (filters.maxKm > 0 ? 1 : 0) +
    (filters.minAmount > 0 ? 1 : 0) +
    (filters.date !== "any" ? 1 : 0) +
    (filters.urgentOnly ? 1 : 0);

  const chips = activeChips(filters, (id) => CATEGORIES.find((c) => c.id === id)?.label ?? "Category");
  const selected = results.find((t) => t.id === activeId) ?? null;

  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters((f) => ({ ...f, [key]: value }));
  }

  function resetDialogFilters() {
    setFilters((f) => ({
      ...f,
      category: DEFAULT_FILTERS.category,
      maxKm: DEFAULT_FILTERS.maxKm,
      minAmount: DEFAULT_FILTERS.minAmount,
      date: DEFAULT_FILTERS.date,
      urgentOnly: DEFAULT_FILTERS.urgentOnly,
    }));
  }

  // When a pin is clicked, bring its card into view in the list.
  useEffect(() => {
    if (!activeId) return;
    const el = document.getElementById(`task-${activeId}`);
    el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeId]);

  return (
    <div className="space-y-6">
      {/* Search and filter button */}
      <section aria-label="Search and filters" className="flex items-center gap-3">
        <label className="relative flex-1">
          <span className="sr-only">Search tasks</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => update("query", e.target.value)}
            placeholder="Search by task, area or keyword"
            className="h-13 w-full rounded-2xl border-2 border-border bg-card pr-4 pl-11 text-base placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-sun/50"
          />
        </label>

        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          aria-haspopup="dialog"
          aria-label={activeCount > 0 ? `Filters, ${activeCount} active` : "Filters"}
          className="btn-chunky relative inline-flex h-13 shrink-0 items-center gap-2 rounded-2xl border-2 border-border bg-card px-4 text-sm font-bold text-foreground hover:border-primary/50"
        >
          <SlidersHorizontal className="size-5 text-primary" aria-hidden="true" />
          <span className="hidden sm:inline">Filters</span>
          {activeCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-2 -right-2 inline-flex size-6 items-center justify-center rounded-full bg-coral font-mono text-xs font-bold text-white ring-2 ring-background"
            >
              {activeCount}
            </span>
          )}
        </button>
      </section>

      {/* Filter dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="filters-title"
        onClick={(event) => {
          // A click on the dialog itself (not its content) is a click on the backdrop.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-3xl border-2 border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-[#1d1640]/50 backdrop:backdrop-blur-sm"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b-2 border-border bg-card px-6 py-5">
          <h2 id="filters-title" className="font-display text-2xl font-extrabold tracking-[-0.02em]">
            Filters
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close filters"
            className="inline-flex size-10 items-center justify-center rounded-full border-2 border-border text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-3 focus-visible:outline-sun"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-7 p-6">
          <div className="space-y-3">
            <p className="text-sm font-bold">Category</p>
            <ChipGroup<CategoryId | "all">
              label="Category"
              value={filters.category}
              onChange={(v) => update("category", v)}
              options={[
                { value: "all", label: "All", count: tasks.length },
                ...CATEGORIES.map((c) => ({ value: c.id, label: c.label, count: categoryCounts[c.id] ?? 0 })),
              ]}
            />
          </div>

          <div className="grid gap-7 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="text-sm font-bold">Distance</p>
              <ChipGroup label="Distance" options={DISTANCE_OPTIONS} value={filters.maxKm} onChange={(v) => update("maxKm", v)} />
            </div>
            <div className="space-y-3">
              <p className="text-sm font-bold">Amount</p>
              <ChipGroup label="Amount" options={AMOUNT_OPTIONS} value={filters.minAmount} onChange={(v) => update("minAmount", v)} />
            </div>
            <div className="space-y-3">
              <p className="text-sm font-bold">When</p>
              <ChipGroup label="When" options={DATE_OPTIONS} value={filters.date} onChange={(v) => update("date", v)} />
            </div>
            <div className="space-y-3">
              <p className="text-sm font-bold">Other</p>
              <button
                type="button"
                aria-pressed={filters.urgentOnly}
                onClick={() => update("urgentOnly", !filters.urgentOnly)}
                className={`${CHIP} ${filters.urgentOnly ? CHIP_ON : CHIP_OFF}`}
              >
                Urgent only
              </button>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 flex items-center justify-between gap-3 border-t-2 border-border bg-card px-6 py-4">
          <button
            type="button"
            onClick={resetDialogFilters}
            disabled={activeCount === 0}
            className="inline-flex h-12 items-center rounded-2xl px-4 text-sm font-bold text-muted-foreground transition-colors hover:text-primary disabled:opacity-40"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="btn-chunky inline-flex h-12 items-center rounded-2xl bg-primary px-6 text-sm font-bold text-primary-foreground"
          >
            Show {results.length} {results.length === 1 ? "task" : "tasks"}
          </button>
        </div>
      </dialog>

      {/* Results bar: count, active filters, sort */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" aria-live="polite">
          <p className="mr-2 text-sm font-bold">
            {results.length} {results.length === 1 ? "task" : "tasks"}
          </p>
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => update(chip.key, clearFilter(filters, chip.key)[chip.key])}
              aria-label={`Remove filter: ${chip.label}`}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-tint-lilac px-3 text-xs font-bold text-foreground hover:bg-primary hover:text-primary-foreground"
            >
              {chip.label}
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ))}
          {chips.length > 0 && (
            <button type="button" onClick={() => setFilters(DEFAULT_FILTERS)} className="text-xs font-bold text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
              Clear all
            </button>
          )}
        </div>

        <label className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
          <span className="sr-only sm:not-sr-only">Sort by</span>
          <select
            value={filters.sort}
            onChange={(e) => update("sort", e.target.value as Filters["sort"])}
            className="h-10 rounded-2xl border-2 border-border bg-card px-3 text-sm font-semibold text-foreground focus:border-primary focus:outline-none"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Mobile switch between list and map */}
      <div role="tablist" aria-label="View" className="inline-flex rounded-full border-2 border-border bg-card p-1 lg:hidden">
        {(["list", "map"] as Mobile[]).map((v) => (
          <button
            key={v}
            role="tab"
            type="button"
            aria-selected={mobile === v}
            onClick={() => setMobile(v)}
            className={`h-9 rounded-full px-5 text-sm font-bold capitalize transition-colors ${
              mobile === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState
          title="No tasks match these filters"
          body="Try a wider distance, another day, or clear the filters. New tasks appear as people nearby post them."
          action={
            <button type="button" onClick={() => setFilters(DEFAULT_FILTERS)} className="btn-chunky inline-flex h-11 items-center rounded-2xl bg-primary px-6 text-sm font-bold text-primary-foreground">
              Clear filters
            </button>
          }
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          {/* List */}
          <ul className={`${mobile === "list" ? "grid" : "hidden"} gap-4 sm:grid-cols-2 lg:grid lg:grid-cols-1 lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto lg:pr-2`}>
            {results.map((task) => {
              const isActive = task.id === activeId;
              return (
                <li
                  key={task.id}
                  id={`task-${task.id}`}
                  onMouseEnter={() => setActiveId(task.id)}
                  className={`rounded-3xl transition-shadow ${isActive ? "ring-4 ring-sun ring-offset-2 ring-offset-background" : ""}`}
                >
                  <TaskCard task={task} subtitle={`Posted by ${posterNames[task.posterId] ?? "Neighbour"}`} />
                </li>
              );
            })}
          </ul>

          {/* Map */}
          <div className={`${mobile === "map" ? "block" : "hidden"} lg:sticky lg:top-24 lg:block`}>
            <div className="relative">
              <TaskMap
                tasks={results}
                activeId={activeId}
                onSelect={setActiveId}
                className="h-[420px] w-full sm:h-[520px] lg:h-[calc(100vh-12rem)] lg:min-h-[480px]"
              />

              <div className="pointer-events-none absolute top-4 left-4 z-[400] rounded-full border-2 border-border bg-card/95 px-3 py-1.5 text-xs font-bold text-foreground shadow-sm backdrop-blur">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-coral" aria-hidden="true" />
                  Showing {results.length} on the map
                </span>
              </div>

              {selected && (
                <div className="absolute inset-x-4 bottom-4 z-[400] rounded-3xl border-2 border-border bg-card/95 p-5 shadow-xl backdrop-blur sm:right-auto sm:w-96">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <StatusBadge status={selected.status} />
                        {selected.urgent && <span className="rounded-full bg-coral px-2.5 py-0.5 text-[0.6875rem] font-bold tracking-wider text-white uppercase">Urgent</span>}
                      </div>
                      <p className="mt-2 truncate font-display text-lg font-bold">{selected.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {selected.area} · {formatDistance(selected.distanceKm)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveId(null)}
                      aria-label="Close preview"
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-border text-muted-foreground hover:text-foreground"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-mono text-xl font-bold text-primary">{formatRupees(selected.amount)}</span>
                    <Link href={`/tasks/${selected.id}`} className="btn-chunky inline-flex h-11 items-center gap-2 rounded-2xl bg-primary px-5 text-sm font-bold text-primary-foreground">
                      View task
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

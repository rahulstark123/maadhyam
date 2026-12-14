"use client";

import { Heart, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Avatar } from "@/components/app/avatar";
import { EmptyState, TaskCard } from "@/components/app/ui";
import type { Person, Task } from "@/lib/types";

type Tab = "tasks" | "helpers";

export function SavedList({ tasks, helpers, names }: { tasks: Task[]; helpers: Person[]; names: Record<string, string> }) {
  const [tab, setTab] = useState<Tab>("tasks");
  const [savedTasks, setSavedTasks] = useState(tasks);
  const [savedHelpers, setSavedHelpers] = useState(helpers);

  return (
    <div className="space-y-8">
      <div role="tablist" aria-label="Saved" className="inline-flex rounded-full border-2 border-border bg-card p-1">
        {(
          [
            { id: "tasks", label: `Tasks ${savedTasks.length}` },
            { id: "helpers", label: `Helpers ${savedHelpers.length}` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`h-10 rounded-full px-5 text-sm font-bold transition-colors ${
              tab === t.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "tasks" ? (
        savedTasks.length === 0 ? (
          <EmptyState title="No saved tasks" body="Tap the heart on a task in Browse to keep it here." />
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2">
            {savedTasks.map((task) => (
              <li key={task.id} className="relative">
                <TaskCard task={task} subtitle={`Posted by ${names[task.posterId] ?? "Neighbour"}`} />
                <button
                  type="button"
                  onClick={() => setSavedTasks((list) => list.filter((t) => t.id !== task.id))}
                  aria-label={`Remove ${task.title} from saved`}
                  className="absolute top-4 right-4 z-10 inline-flex size-9 items-center justify-center rounded-full border-2 border-border bg-card text-coral transition-colors hover:bg-coral hover:text-white"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )
      ) : savedHelpers.length === 0 ? (
        <EmptyState title="No saved helpers" body="Save a helper you liked from their profile to hire them again." />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {savedHelpers.map((p) => (
            <li key={p.id} className="card-pop flex items-center gap-4 rounded-3xl border-2 border-border bg-card p-5">
              <Avatar name={p.name} id={p.id} />
              <div className="min-w-0 flex-1">
                <Link href={`/people/${p.id}`} className="block truncate font-display text-lg font-extrabold hover:text-primary">
                  {p.name}
                </Link>
                <p className="truncate text-sm text-muted-foreground">
                  {p.area} · {p.rating.toFixed(1)} ★ · {p.completedTasks} tasks
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSavedHelpers((list) => list.filter((h) => h.id !== p.id))}
                aria-label={`Remove ${p.name} from saved`}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-tint-pink text-[#9d174d] transition-colors hover:bg-pink"
              >
                <Heart className="size-5 fill-current" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

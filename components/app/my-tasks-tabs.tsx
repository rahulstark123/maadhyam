"use client";

import { useState } from "react";
import { PostTaskButton } from "@/components/app/post-task-modal";
import { EmptyState, PrimaryLink, TaskCard } from "@/components/app/ui";
import type { Task } from "@/lib/types";

type Tab = "posted" | "accepted";

export function MyTasksTabs({
  posted,
  accepted,
  names,
}: {
  posted: Task[];
  accepted: Task[];
  names: Record<string, string>;
}) {
  const [tab, setTab] = useState<Tab>("posted");
  const list = tab === "posted" ? posted : accepted;

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "posted", label: "Posted by me", count: posted.length },
    { id: "accepted", label: "Accepted by me", count: accepted.length },
  ];

  return (
    <div className="space-y-8">
      <div role="tablist" aria-label="My tasks" className="inline-flex rounded-full border border-border bg-card p-1">
        {tabs.map((t) => {
          const selected = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setTab(t.id)}
              className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors ${
                selected ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
              <span className={`font-mono text-xs ${selected ? "opacity-80" : ""}`}>{t.count}</span>
            </button>
          );
        })}
      </div>

      {list.length === 0 ? (
        <EmptyState
          title={tab === "posted" ? "You have not posted a task yet" : "You have not accepted a task yet"}
          body={
            tab === "posted"
              ? "Post something you need help with, and people nearby will see it."
              : "Browse tasks near you and accept one that fits your day."
          }
          action={
            tab === "posted" ? (
              <PostTaskButton />
            ) : (
              <PrimaryLink href="/tasks">Browse tasks</PrimaryLink>
            )
          }
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {list.map((task) => {
            const otherId = tab === "posted" ? task.doerId : task.posterId;
            const name = otherId ? (names[otherId] ?? "Neighbour") : null;
            const subtitle = name ? (tab === "posted" ? `Helper: ${name}` : `Posted by ${name}`) : undefined;
            return (
              <li key={task.id}>
                <TaskCard task={task} subtitle={subtitle} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

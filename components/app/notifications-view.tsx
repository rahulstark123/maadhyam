"use client";

import { Bell, ClipboardList, MessageCircle, Star, Wallet, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { formatDateTime } from "@/lib/format";
import type { AppNotification, NotificationKind } from "@/lib/community-data";

/* One icon style for every kind. The unread dot and bold title carry the state, not extra colour. */
const KIND: Record<NotificationKind, LucideIcon> = {
  task: ClipboardList,
  payment: Wallet,
  message: MessageCircle,
  review: Star,
  system: Bell,
};

export function NotificationsView({ items }: { items: AppNotification[] }) {
  const [list, setList] = useState(items);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const unread = list.filter((n) => !n.read).length;
  const shown = filter === "unread" ? list.filter((n) => !n.read) : list;

  function markRead(id: string) {
    setList((all) => all.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  function markAllRead() {
    setList((all) => all.map((n) => ({ ...n, read: true })));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Show" className="inline-flex rounded-full border-2 border-border bg-card p-1">
          {(["all", "unread"] as const).map((f) => (
            <button
              key={f}
              role="tab"
              type="button"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`h-9 rounded-full px-5 text-sm font-bold capitalize transition-colors ${
                filter === f ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f === "unread" ? `Unread ${unread}` : "All"}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={markAllRead}
          disabled={unread === 0}
          className="inline-flex h-10 items-center rounded-2xl px-4 text-sm font-bold text-primary transition-colors hover:bg-tint-lilac disabled:opacity-40"
        >
          Mark all as read
        </button>
      </div>

      {shown.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-primary/30 bg-tint-lilac/60 p-10 text-center">
          <p className="font-display text-xl font-extrabold">You are all caught up</p>
          <p className="mt-2 text-sm text-muted-foreground">New task, payment and message updates will show up here.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {shown.map((n) => {
            const Icon = KIND[n.kind];
            return (
              <li key={n.id}>
                <Link
                  href={n.href}
                  onClick={() => markRead(n.id)}
                  className={`card-pop flex gap-4 rounded-3xl border-2 p-5 ${
                    n.read ? "border-border bg-card" : "border-primary/40 bg-tint-lilac/50"
                  }`}
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-tint-lilac text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-display font-bold leading-snug">{n.title}</span>
                      {!n.read && <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-coral" aria-label="Unread" />}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{n.body}</span>
                    <time dateTime={n.at} className="mt-2 block text-xs font-semibold text-muted-foreground">
                      {formatDateTime(n.at)}
                    </time>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

"use client";

import { Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { formatDateTime } from "@/lib/format";
import { CURRENT_USER_ID } from "@/lib/mock-data";
import type { ChatMessage } from "@/lib/community-data";

const QUICK_REPLIES = ["On my way", "Running 10 minutes late", "Task is done, please check", "Can we move the time?"];

/* Task conversation. Messages stay on this screen for now; the backend will store and push them. */
export function ChatThread({ initial, withName, taskTitle }: { initial: ChatMessage[]; withName: string; taskTitle: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>(initial);
  const [draft, setDraft] = useState("");

  function send(text: string) {
    const clean = text.trim();
    if (!clean) return;
    setMessages((list) => [...list, { id: `local-${list.length}-${Date.now()}`, from: CURRENT_USER_ID, text: clean, at: new Date().toISOString() }]);
    setDraft("");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(draft);
  }

  return (
    <section aria-label={`Conversation with ${withName}`} className="flex min-h-[60vh] flex-col overflow-hidden rounded-3xl border-2 border-border bg-card">
      <div className="flex items-center justify-between gap-4 border-b-2 border-border px-5 py-4">
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-extrabold">{withName}</p>
          <p className="truncate text-sm font-medium text-muted-foreground">About: {taskTitle}</p>
        </div>
      </div>

      <ol className="flex-1 space-y-3 overflow-y-auto p-5" aria-live="polite">
        {messages.map((m) => {
          const mine = m.from === CURRENT_USER_ID;
          return (
            <li key={m.id} className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
              <p
                className={`max-w-[80%] rounded-3xl px-4 py-3 text-sm leading-relaxed font-medium sm:max-w-[65%] ${
                  mine ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md bg-muted text-foreground"
                }`}
              >
                {m.text}
              </p>
              <time dateTime={m.at} className="mt-1 px-1 text-[11px] font-medium text-muted-foreground">
                {formatDateTime(m.at)}
              </time>
            </li>
          );
        })}
      </ol>

      <div className="space-y-3 border-t-2 border-border p-4">
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Quick replies">
          {QUICK_REPLIES.map((reply) => (
            <button
              key={reply}
              type="button"
              onClick={() => send(reply)}
              className="shrink-0 rounded-full border-2 border-border px-3.5 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              {reply}
            </button>
          ))}
        </div>

        <form onSubmit={onSubmit} className="flex items-center gap-2">
          <label className="sr-only" htmlFor="chat-draft">
            Write a message
          </label>
          <input
            id="chat-draft"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a message"
            className="h-12 min-w-0 flex-1 rounded-2xl border-2 border-border bg-background px-4 text-base placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-sun/50"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Send message"
            className="btn-chunky inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground disabled:opacity-40"
          >
            <Send className="size-5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

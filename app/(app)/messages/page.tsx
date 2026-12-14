import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Avatar } from "@/components/app/avatar";
import { EmptyState, PageHeader } from "@/components/app/ui";
import { CONVERSATIONS } from "@/lib/community-data";
import { formatDateTime } from "@/lib/format";
import { CURRENT_USER_ID, getPerson, getTask } from "@/lib/mock-data";

export const metadata = { title: "Messages" };

export default function MessagesPage() {
  const rows = CONVERSATIONS.map((c) => {
    const last = c.messages[c.messages.length - 1];
    const other = getPerson(c.withId);
    return {
      id: c.id,
      withId: c.withId,
      withName: other?.name ?? "Neighbour",
      taskTitle: getTask(c.taskId)?.title ?? "Task",
      lastText: last ? (last.from === CURRENT_USER_ID ? `You: ${last.text}` : last.text) : "No messages yet",
      at: last?.at,
      unread: last ? last.from !== CURRENT_USER_ID : false,
    };
  });

  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Inbox" title="Messages" action={<p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Chat about a task with the person you are working with. Keep details in one place.</p>} />

      {rows.length === 0 ? (
        <EmptyState title="No conversations yet" body="When you accept or post a task, you can message the other person here." />
      ) : (
        <ul className="space-y-3">
          {rows.map((r) => (
            <li key={r.id}>
              <Link href={`/messages/${r.id}`} className="card-pop group flex items-center gap-4 rounded-3xl border-2 border-border bg-card p-5">
                <Avatar name={r.withName} id={r.withId} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-3">
                    <span className="truncate font-display text-lg font-extrabold">{r.withName}</span>
                    {r.at && <time dateTime={r.at} className="shrink-0 text-xs font-semibold text-muted-foreground">{formatDateTime(r.at)}</time>}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-semibold text-primary">{r.taskTitle}</span>
                  <span className={`mt-1 block truncate text-sm ${r.unread ? "font-bold text-foreground" : "text-muted-foreground"}`}>{r.lastText}</span>
                </span>
                {r.unread ? (
                  <span className="size-3 shrink-0 rounded-full bg-coral" aria-label="Unread" />
                ) : (
                  <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden="true" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <MessageCircle className="size-4" aria-hidden="true" />
        Messages are kept to tasks, so help stays connected to the work.
      </p>
    </div>
  );
}

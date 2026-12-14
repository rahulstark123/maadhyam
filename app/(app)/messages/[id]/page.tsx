import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ChatThread } from "@/components/app/chat-thread";
import { CONVERSATIONS } from "@/lib/community-data";
import { getPerson, getTask } from "@/lib/mock-data";

export const metadata = { title: "Conversation" };

export default async function ConversationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const conversation = CONVERSATIONS.find((c) => c.id === id);
  if (!conversation) notFound();

  const other = getPerson(conversation.withId);
  const task = getTask(conversation.taskId);

  return (
    <div className="space-y-6">
      <Link href="/messages" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" />
        All messages
      </Link>
      <ChatThread initial={conversation.messages} withName={other?.name ?? "Neighbour"} taskTitle={task?.title ?? "Task"} />
      {task && (
        <Link href={`/tasks/${task.id}`} className="inline-flex text-sm font-bold text-muted-foreground hover:text-primary">
          View the task →
        </Link>
      )}
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, MapPin, Star } from "lucide-react";
import { TaskActions } from "@/components/app/task-actions";
import { PageHeader } from "@/components/app/ui";
import { CATEGORIES, CURRENT_USER_ID, getPerson, getTask } from "@/lib/mock-data";
import { formatDateTime, formatDistance, formatRupees } from "@/lib/format";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const task = getTask(id);
  return { title: task ? task.title : "Task not found" };
}

export default async function TaskDetailPage({ params }: Props) {
  const { id } = await params;
  const task = getTask(id);
  if (!task) notFound();

  const poster = getPerson(task.posterId);
  const category = CATEGORIES.find((c) => c.id === task.category)?.label ?? "Other";

  return (
    <div className="space-y-10">
      <Link href="/tasks" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to tasks
      </Link>

      <PageHeader eyebrow={category} title={task.title} />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-8">
          <section className="rounded-3xl border-2 border-border bg-card p-6 sm:p-8">
            <h2 className="text-lg font-semibold">About this task</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{task.description}</p>

            <dl className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-muted-foreground">Where</dt>
                <dd className="mt-1 inline-flex items-center gap-2 font-medium">
                  <MapPin className="size-4 text-muted-foreground" aria-hidden="true" />
                  {task.area} · {formatDistance(task.distanceKm)}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">When</dt>
                <dd className="mt-1 inline-flex items-center gap-2 font-medium">
                  <Clock className="size-4 text-muted-foreground" aria-hidden="true" />
                  {formatDateTime(task.scheduledAt)}
                </dd>
              </div>
            </dl>
          </section>

          <TaskActions initial={task} />
        </div>

        <aside className="space-y-6">
          <section className="rounded-3xl border-2 border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">Amount</p>
            <p className="mt-2 font-mono text-4xl font-semibold tracking-tight">{formatRupees(task.amount)}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Held safely when the task is posted. Released to the helper once the poster confirms the work is done.
            </p>
          </section>

          {poster && (
            <section className="rounded-3xl border-2 border-border bg-card p-6">
              <p className="text-sm text-muted-foreground">Posted by</p>
              <p className="mt-2 text-lg font-semibold">{task.posterId === CURRENT_USER_ID ? `${poster.name} (you)` : poster.name}</p>
              <p className="text-sm text-muted-foreground">{poster.area}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <Star className="size-4 fill-current" aria-hidden="true" />
                {poster.rating.toFixed(1)} · {poster.completedTasks} tasks completed
              </p>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}

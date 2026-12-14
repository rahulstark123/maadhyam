import { PageHeader } from "@/components/app/ui";
import { TaskBrowser } from "@/components/app/task-browser";
import { CURRENT_USER_ID, getPerson, getTasks } from "@/lib/mock-data";

export const metadata = { title: "Browse tasks" };

export default function BrowseTasksPage() {
  const tasks = getTasks().filter((t) => t.status === "open" && t.posterId !== CURRENT_USER_ID);
  const posterNames = Object.fromEntries(
    tasks.map((t) => [t.posterId, getPerson(t.posterId)?.name ?? "Neighbour"]),
  );

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Browse"
        title="Tasks near you"
        action={<p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Amounts are held safely. You are paid once the work is confirmed.</p>}
      />
      <TaskBrowser tasks={tasks} posterNames={posterNames} />
    </div>
  );
}

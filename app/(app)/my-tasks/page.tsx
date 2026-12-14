import { MyTasksTabs } from "@/components/app/my-tasks-tabs";
import { PageHeader } from "@/components/app/ui";
import { getAcceptedTasks, getPerson, getPostedTasks, CURRENT_USER_ID } from "@/lib/mock-data";

export const metadata = { title: "My tasks" };

export default function MyTasksPage() {
  const posted = getPostedTasks(CURRENT_USER_ID);
  const accepted = getAcceptedTasks(CURRENT_USER_ID);

  // Names for the other side of each task (helper for posted, poster for accepted).
  const ids = new Set([...posted.map((t) => t.doerId), ...accepted.map((t) => t.posterId)]);
  const names: Record<string, string> = {};
  ids.forEach((id) => {
    if (id) names[id] = getPerson(id)?.name ?? "Neighbour";
  });

  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Tasks" title="My tasks" />
      <MyTasksTabs posted={posted} accepted={accepted} names={names} />
    </div>
  );
}

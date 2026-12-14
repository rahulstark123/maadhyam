import { PageHeader } from "@/components/app/ui";
import { SavedList } from "@/components/app/saved-list";
import { getPerson, getTasks, CURRENT_USER_ID } from "@/lib/mock-data";

export const metadata = { title: "Saved" };

export default function SavedPage() {
  // Sample saved items. Saving will be stored per user once the backend is connected.
  const tasks = getTasks()
    .filter((t) => t.status === "open" && t.posterId !== CURRENT_USER_ID)
    .slice(0, 3);
  const helpers = ["p1", "p2"].map((id) => getPerson(id)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const names = Object.fromEntries(tasks.map((t) => [t.posterId, getPerson(t.posterId)?.name ?? "Neighbour"]));

  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Your shortlist" title="Saved" action={<p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Tasks you are thinking about and helpers you would hire again.</p>} />
      <SavedList tasks={tasks} helpers={helpers} names={names} />
    </div>
  );
}

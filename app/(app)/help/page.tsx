import { HelpCenter } from "@/components/app/help-center";
import { PageHeader } from "@/components/app/ui";
import { getTasks, CURRENT_USER_ID } from "@/lib/mock-data";

export const metadata = { title: "Help" };

export default function HelpPage() {
  const taskOptions = getTasks()
    .filter((t) => t.posterId === CURRENT_USER_ID || t.doerId === CURRENT_USER_ID)
    .map((t) => ({ id: t.id, title: t.title }));

  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Support" title="How can we help?" action={<p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Answers to common questions, and a direct way to raise a concern about a task.</p>} />
      <HelpCenter taskOptions={taskOptions} />
    </div>
  );
}

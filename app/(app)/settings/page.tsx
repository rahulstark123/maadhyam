import { PageHeader } from "@/components/app/ui";
import { SettingsForm } from "@/components/app/settings-form";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Account" title="Settings" action={<p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Language, currency, alerts and privacy. Change them any time.</p>} />
      <SettingsForm />
    </div>
  );
}

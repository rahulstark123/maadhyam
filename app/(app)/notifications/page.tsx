import { NotificationsView } from "@/components/app/notifications-view";
import { PageHeader } from "@/components/app/ui";
import { NOTIFICATIONS } from "@/lib/community-data";

export const metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Updates" title="Notifications" />
      <NotificationsView items={NOTIFICATIONS} />
    </div>
  );
}

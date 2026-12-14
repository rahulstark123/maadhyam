import { ProfileForm } from "@/components/app/profile-form";
import { PageHeader } from "@/components/app/ui";
import { getProfile } from "@/lib/mock-data";

export const metadata = { title: "Profile" };

export default function ProfilePage() {
  const profile = getProfile();
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Profile" title="Your profile" />
      <ProfileForm profile={profile} />
    </div>
  );
}

"use client";

import { type FormEvent, useState } from "react";
import { ChoicePills, TextField } from "@/components/auth/auth-ui";
import { isValidEmail } from "@/lib/validation";
import type { Profile } from "@/lib/types";

const ROLE_OPTIONS = [
  { value: "post", label: "Post tasks" },
  { value: "help", label: "Do tasks" },
  { value: "both", label: "Both" },
];

export function ProfileForm({ profile }: { profile: Profile }) {
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [area, setArea] = useState(profile.area);
  const [bio, setBio] = useState(profile.bio);
  const [role, setRole] = useState<string>(profile.role);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (area.trim().length < 3) next.area = "Enter your area or locality.";
    setErrors(next);
    setSaved(false);
    if (Object.keys(next).length > 0) return;

    setSaving(true);
    // TODO: save the profile through the API once the backend is built.
    await new Promise((resolve) => setTimeout(resolve, 400));
    setSaving(false);
    setSaved(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6 rounded-3xl border-2 border-border bg-card p-6 sm:p-8">
        <TextField label="Full name" name="name" autoComplete="name" value={name} onChange={setName} error={errors.name} />
        <TextField label="Email address" name="email" type="email" autoComplete="email" value={email} onChange={setEmail} error={errors.email} />
        <TextField
          label="Area or locality"
          name="area"
          placeholder="For example, Koramangala 5th Block"
          value={area}
          onChange={setArea}
          error={errors.area}
          hint="Tasks near this area are shown first."
        />

        <div>
          <label htmlFor="bio" className="text-sm font-medium">
            About you
          </label>
          <textarea
            id="bio"
            name="bio"
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="mt-2 w-full resize-y rounded-2xl border-2 border-border bg-background px-4 py-3 text-base focus:border-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-sun/50"
          />
        </div>

        <ChoicePills label="I mainly want to" name="role" options={ROLE_OPTIONS} value={role} onChange={setRole} />

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-12 items-center justify-center btn-chunky rounded-2xl bg-primary px-7 text-base font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-70"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
          {saved && (
            <span role="status" className="text-sm text-muted-foreground">
              Not saved yet. Saving starts when the backend is connected.
            </span>
          )}
        </div>
      </div>

      <aside className="h-fit space-y-6 rounded-3xl border-2 border-border bg-card p-6 sm:p-8 lg:sticky lg:top-8">
        <div>
          <p className="text-sm text-muted-foreground">Rating</p>
          <p className="mt-2 font-mono text-3xl font-semibold">{profile.rating.toFixed(1)}</p>
          <p className="mt-1 text-sm text-muted-foreground">From {profile.completedTasks} completed tasks</p>
        </div>
        <div className="border-t border-border pt-6">
          <p className="text-sm font-medium">Skills</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <li key={skill} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                {skill}
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-border pt-6 text-sm text-muted-foreground">
          <p>Phone</p>
          <p className="mt-1 font-mono text-foreground">{profile.phone}</p>
        </div>
      </aside>
    </form>
  );
}

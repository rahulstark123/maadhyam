import type { ReactNode } from "react";
import { AppShell } from "@/components/app/app-shell";
import { PostTaskProvider } from "@/components/app/post-task-modal";

/* Signed-in area: sidebar on desktop, top bar and bottom tabs on mobile. "Post a task" opens a modal. */
export default function AppLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <PostTaskProvider>
      <AppShell>{children}</AppShell>
    </PostTaskProvider>
  );
}

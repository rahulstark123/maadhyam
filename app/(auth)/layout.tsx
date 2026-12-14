import type { ReactNode } from "react";
import { AuthShell } from "@/components/auth/auth-shell";

/** Layout for login and signup: minimal header, centred card, no marketing navbar or footer. */
export default function AuthLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <AuthShell>{children}</AuthShell>;
}

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

/** Minimal frame for login and signup: a bright brand backdrop, logo, back link and centred content. */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="hero-brand relative isolate flex min-h-screen flex-col overflow-hidden text-white">
      <span className="blob -top-24 -left-20 size-96 bg-pink" aria-hidden="true" />
      <span className="blob -right-24 bottom-10 size-96 bg-sky" aria-hidden="true" />

      <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <Link href="/" aria-label="Maadhyam home" className="rounded-2xl bg-card px-3 py-2 text-foreground outline-offset-4 focus-visible:outline-2 focus-visible:outline-sun">
          <Logo />
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-white/15 hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="relative flex flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-16">
        <div className="w-full max-w-md">{children}</div>
      </main>

      <p className="relative px-4 pb-8 text-center text-xs font-medium text-white/75">© 2026 Maadhyam. All rights reserved.</p>
    </div>
  );
}

"use client";

import {
  Bell,
  BookmarkCheck,
  ClipboardList,
  Gift,
  Home,
  LifeBuoy,
  LogOut,
  MessageCircle,
  PlusCircle,
  Search,
  Settings,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { PostTaskButton, usePostTask } from "@/components/app/post-task-modal";
import { NOTIFICATIONS } from "@/lib/community-data";
import { getProfile } from "@/lib/mock-data";

type NavItem = { href: string | null; label: string; shortLabel: string; icon: LucideIcon; tone: string };

/* "Post a task" has no href: it opens the modal instead of changing page. */
const MAIN_NAV: NavItem[] = [
  { href: "/dashboard", label: "Home", shortLabel: "Home", icon: Home, tone: "bg-sun" },
  { href: "/tasks", label: "Browse tasks", shortLabel: "Browse", icon: Search, tone: "bg-sky" },
  { href: null, label: "Post a task", shortLabel: "Post", icon: PlusCircle, tone: "bg-pink" },
  { href: "/messages", label: "Messages", shortLabel: "Messages", icon: MessageCircle, tone: "bg-coral" },
  { href: "/my-tasks", label: "My tasks", shortLabel: "My tasks", icon: ClipboardList, tone: "bg-mint" },
  { href: "/wallet", label: "Wallet", shortLabel: "Wallet", icon: Wallet, tone: "bg-lilac" },
];

const ACCOUNT_NAV: NavItem[] = [
  { href: "/saved", label: "Saved", shortLabel: "Saved", icon: BookmarkCheck, tone: "bg-pink" },
  { href: "/verify", label: "Verify and safety", shortLabel: "Verify", icon: ShieldCheck, tone: "bg-mint" },
  { href: "/referrals", label: "Refer and earn", shortLabel: "Refer", icon: Gift, tone: "bg-sun" },
  { href: "/help", label: "Help", shortLabel: "Help", icon: LifeBuoy, tone: "bg-sky" },
  { href: "/settings", label: "Settings", shortLabel: "Settings", icon: Settings, tone: "bg-lilac" },
];

/* Active when the path is the item, or a page under it. */
function isActive(pathname: string, href: string | null) {
  if (!href) return false;
  if (href === "/tasks") return pathname === "/tasks" || pathname.startsWith("/tasks/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { openPostTask } = usePostTask();
  const me = getProfile();
  const unread = NOTIFICATIONS.filter((n) => !n.read).length;
  const initials = me.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  const bellLabel = unread > 0 ? `Notifications, ${unread} unread` : "Notifications";
  const bell = (
    <Link
      href="/notifications"
      aria-label={bellLabel}
      aria-current={isActive(pathname, "/notifications") ? "page" : undefined}
      className="relative inline-flex size-11 items-center justify-center rounded-2xl border-2 border-border bg-card transition-colors hover:border-primary/50"
    >
      <Bell className="size-5" aria-hidden="true" />
      {unread > 0 && (
        <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-coral px-1.5 font-mono text-[11px] font-bold text-white ring-2 ring-background">
          {unread}
        </span>
      )}
    </Link>
  );

  function renderSideItem(item: NavItem) {
    const Icon = item.icon;
    const active = isActive(pathname, item.href);
    const className = `flex h-11 items-center gap-3 rounded-2xl px-3 text-left text-sm font-bold transition-all ${
      active ? "bg-primary text-primary-foreground shadow-[0_4px_0_var(--primary-shadow)]" : "text-muted-foreground hover:bg-muted hover:text-foreground"
    }`;
    const iconBox = `inline-flex size-8 shrink-0 items-center justify-center rounded-xl ${active ? "bg-white text-primary" : "bg-muted text-foreground"}`;
    if (!item.href) {
      return (
        <button key={item.label} type="button" onClick={openPostTask} className={className}>
          <span className={iconBox}>
            <Icon className="size-4" aria-hidden="true" />
          </span>
          {item.label}
        </button>
      );
    }
    return (
      <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={className}>
        <span className={iconBox}>
          <Icon className="size-4" aria-hidden="true" />
        </span>
        {item.label}
      </Link>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r-2 border-border bg-card lg:flex">
        <div className="px-6 pt-6">
          <Link href="/dashboard" aria-label="Maadhyam home" className="rounded-2xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
            <Logo />
          </Link>
        </div>

        <nav aria-label="Main" className="mt-8 flex-1 space-y-1 overflow-y-auto px-4 pb-4">
          {MAIN_NAV.map(renderSideItem)}

          <p className="px-3 pt-6 pb-2 text-[11px] font-bold tracking-widest text-muted-foreground uppercase">Account</p>
          {ACCOUNT_NAV.map(renderSideItem)}
        </nav>

        <div className="space-y-2 border-t-2 border-border p-4">
          <Link
            href="/profile"
            aria-current={isActive(pathname, "/profile") ? "page" : undefined}
            className={`flex items-center gap-3 rounded-2xl border-2 border-border p-3 transition-colors hover:bg-muted ${isActive(pathname, "/profile") ? "bg-muted" : ""}`}
          >
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-pink font-display text-sm font-extrabold text-[#1d1640]">{initials}</span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold">{me.name}</span>
              <span className="block truncate text-xs text-muted-foreground">{me.area}</span>
            </span>
          </Link>
          <Link href="/login" className="flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <LogOut className="size-4" aria-hidden="true" />
            Log out
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Desktop top bar: quick action, alerts and theme */}
        <header className="sticky top-0 z-40 hidden h-18 items-center justify-end gap-3 bg-background/85 px-8 backdrop-blur-md lg:flex xl:px-12">
          <PostTaskButton className="h-11" />
          {bell}
          <ThemeToggle />
        </header>

        {/* Mobile and tablet top bar */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between bg-background/90 px-4 backdrop-blur-md lg:hidden">
          <Link href="/dashboard" aria-label="Maadhyam home" className="outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
            <Logo size={30} />
          </Link>
          <div className="flex items-center gap-2">
            {bell}
            <ThemeToggle />
            <Link
              href="/profile"
              aria-label="Profile"
              className="inline-flex size-10 items-center justify-center rounded-full bg-pink font-display text-xs font-extrabold text-[#1d1640] ring-2 ring-card"
            >
              {initials}
            </Link>
          </div>
        </header>

        <main id="main" className="flex-1 px-4 pt-6 pb-32 sm:px-8 lg:px-12 lg:pt-8 lg:pb-16">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>

        {/* Mobile bottom navigation: a floating bar with a coloured pill for the active tab */}
        <nav aria-label="Main" className="fixed inset-x-3 bottom-3 z-40 rounded-3xl border-2 border-border bg-card/95 shadow-xl shadow-primary/10 backdrop-blur-md lg:hidden">
          <ul className="mx-auto grid max-w-md grid-cols-5 p-1.5">
            {[MAIN_NAV[0], MAIN_NAV[1], MAIN_NAV[2], MAIN_NAV[3], MAIN_NAV[5]].map((item) => {
              const Icon = item.icon;
              const active = isActive(pathname, item.href);
              const className = `flex h-14 w-full flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.6875rem] font-bold transition-colors ${
                active ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`;
              return (
                <li key={item.label}>
                  {item.href ? (
                    <Link href={item.href} aria-current={active ? "page" : undefined} className={className}>
                      <Icon className="size-5" aria-hidden="true" />
                      {item.shortLabel}
                    </Link>
                  ) : (
                    <button type="button" onClick={openPostTask} className={className}>
                      <Icon className="size-5" aria-hidden="true" />
                      {item.shortLabel}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

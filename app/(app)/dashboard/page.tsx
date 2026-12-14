import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ActivityChart, EarningsChart, StatusChart } from "@/components/app/charts";
import { PostTaskButton } from "@/components/app/post-task-modal";
import { getActivitySeries, getEarningsSeries, getStatusBreakdown } from "@/lib/analytics";
import { EmptyState, StatCard, TaskCard } from "@/components/app/ui";
import { CURRENT_USER_ID, getAcceptedTasks, getPerson, getPostedTasks, getProfile, getTasks } from "@/lib/mock-data";
import { formatRupees } from "@/lib/format";
import { getWalletSummary } from "@/lib/wallet";

export const metadata = { title: "Home" };

export default function DashboardPage() {
  const me = getProfile();
  const allTasks = getTasks();
  const posted = getPostedTasks(CURRENT_USER_ID);
  const accepted = getAcceptedTasks(CURRENT_USER_ID);
  const wallet = getWalletSummary(CURRENT_USER_ID);

  const nearby = allTasks
    .filter((t) => t.status === "open" && t.posterId !== CURRENT_USER_ID)
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 3);

  // Things that need the signed-in person to act next.
  const attention = [
    ...accepted.filter((t) => t.status === "accepted"),
    ...posted.filter((t) => t.status === "submitted"),
  ];

  const openNearby = allTasks.filter((t) => t.status === "open" && t.posterId !== CURRENT_USER_ID).length;

  const earnings = getEarningsSeries(CURRENT_USER_ID);
  const activity = getActivitySeries();
  const statusRows = getStatusBreakdown(CURRENT_USER_ID);

  return (
    <div className="space-y-10">
      <section aria-label="Welcome" className="hero-brand relative overflow-hidden rounded-[2rem] p-6 text-white shadow-2xl shadow-primary/25 sm:p-10">
        <span className="blob -top-20 -right-16 size-72 bg-sun" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-wider uppercase">Home</span>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              Hi, {me.name.split(" ")[0]} <span aria-hidden="true">👋</span>
            </h1>
            <p className="mt-3 max-w-md text-base font-medium text-white/85">
              {openNearby} tasks are open near you. {attention.length > 0 ? `${attention.length} need your attention.` : "You are all caught up."}
            </p>
          </div>
          <PostTaskButton tone="sun" className="h-13 px-7 text-base" />
        </div>
      </section>

      <section aria-label="Summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Open tasks near you" value={String(openNearby)} hint="Ready to pick up" tone="primary" />
        <StatCard label="Available balance" value={formatRupees(wallet.available)} hint="Can be withdrawn" tone="plain" />
        <StatCard label="Held in escrow" value={formatRupees(wallet.held)} hint="For tasks you posted" tone="plain" />
        <StatCard label="Total earned" value={formatRupees(wallet.earned)} hint="From finished work" tone="plain" />
      </section>

      <section aria-label="Charts" className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <EarningsChart days={earnings.days} total={earnings.total} />
        </div>
        <StatusChart rows={statusRows} />
        <div className="lg:col-span-3">
          <ActivityChart days={activity} />
        </div>
      </section>

      <section aria-labelledby="attention-heading" className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 id="attention-heading" className="font-display text-2xl font-extrabold tracking-[-0.02em]">
            Needs your attention
          </h2>
          <Link href="/my-tasks" className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
            All my tasks <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {attention.length === 0 ? (
          <EmptyState title="All caught up" body="Nothing needs your action right now. New requests will show up here." />
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {attention.map((task) => {
              const isMine = task.posterId === CURRENT_USER_ID;
              const other = isMine ? getPerson(task.doerId ?? "") : getPerson(task.posterId);
              const subtitle = isMine ? `Helper: ${other?.name ?? "Neighbour"}` : `Posted by ${other?.name ?? "Neighbour"}`;
              return (
                <li key={task.id}>
                  <TaskCard task={task} subtitle={subtitle} />
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="nearby-heading" className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 id="nearby-heading" className="font-display text-2xl font-extrabold tracking-[-0.02em]">
            Near you
          </h2>
          <Link href="/tasks" className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
            Browse all <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-4 md:grid-cols-3">
          {nearby.map((task) => (
            <li key={task.id}>
              <TaskCard task={task} subtitle={`Posted by ${getPerson(task.posterId)?.name ?? "Neighbour"}`} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

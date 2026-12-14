import { ArrowDownLeft, ArrowUpRight, Lock } from "lucide-react";
import { EmptyState, PageHeader, StatCard } from "@/components/app/ui";
import { formatDateTime, formatRupees } from "@/lib/format";
import { getTransactions } from "@/lib/mock-data";
import type { Transaction, TransactionType } from "@/lib/types";
import { getWalletSummary } from "@/lib/wallet";

export const metadata = { title: "Wallet" };

const TYPE_LABEL: Record<TransactionType, string> = {
  hold: "Held in escrow",
  release: "Payment received",
  credit: "Credit",
  withdrawal: "Withdrawal",
};

function isIncoming(type: TransactionType) {
  return type === "release" || type === "credit";
}

function TransactionRow({ tx }: { tx: Transaction }) {
  const incoming = isIncoming(tx.type);
  const Icon = tx.type === "hold" ? Lock : incoming ? ArrowDownLeft : ArrowUpRight;
  const sign = tx.type === "hold" ? "" : incoming ? "+" : "−";
  return (
    <li className="flex items-center gap-4 py-5">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted ring-1 ring-border">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{tx.label}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {TYPE_LABEL[tx.type]} · {formatDateTime(tx.date)}
        </p>
      </div>
      <span className="font-mono text-sm font-semibold whitespace-nowrap">
        {sign}
        {formatRupees(tx.amount)}
      </span>
    </li>
  );
}

export default function WalletPage() {
  const wallet = getWalletSummary();
  const transactions = [...getTransactions()].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Wallet" title="Your money" />

      <section aria-label="Balances" className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Available" value={formatRupees(wallet.available)} hint="Ready to withdraw" tone="primary" />
        <StatCard label="Held in escrow" value={formatRupees(wallet.held)} hint="For tasks you posted" tone="plain" />
        <StatCard label="Total earned" value={formatRupees(wallet.earned)} hint="From finished work" tone="plain" />
      </section>

      <section className="flex flex-col gap-4 rounded-3xl border-2 border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">Withdraw to bank</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Withdrawals open once your bank account is verified. Until then, your earnings stay here.
          </p>
        </div>
        <button
          type="button"
          disabled
          className="inline-flex h-11 shrink-0 cursor-not-allowed items-center justify-center rounded-full border border-border px-6 text-sm font-medium text-muted-foreground"
        >
          Withdraw
        </button>
      </section>

      <section aria-labelledby="history-heading">
        <h2 id="history-heading" className="text-xl font-semibold tracking-[-0.01em]">
          Transaction history
        </h2>
        {transactions.length === 0 ? (
          <div className="mt-5">
            <EmptyState title="No transactions yet" body="Payments for your tasks will show here." />
          </div>
        ) : (
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {transactions.map((tx) => (
              <TransactionRow key={tx.id} tx={tx} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

import { CURRENT_USER_ID, getPostedTasks, getTransactions } from "@/lib/mock-data";

/*
 * Wallet rules in one place:
 * - Available: money earned (releases and credits) minus withdrawals.
 * - Held: amounts for tasks I posted that are not finished yet. The money is in escrow.
 * - Earned: all money received for finished work.
 */
export function getWalletSummary(userId: string = CURRENT_USER_ID) {
  const transactions = getTransactions();
  const received = transactions
    .filter((t) => t.type === "release" || t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);
  const withdrawn = transactions.filter((t) => t.type === "withdrawal").reduce((sum, t) => sum + t.amount, 0);

  const held = getPostedTasks(userId)
    .filter((t) => t.status === "open" || t.status === "accepted" || t.status === "submitted")
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    available: received - withdrawn,
    held,
    earned: received,
  };
}

import { Transaction } from "@/utils/types";

export const calculateMonthlySpend = (transactions: Transaction[]) =>
  transactions
    .filter((transaction) => transaction.type === "debit")
    .reduce((total, transaction) => total + transaction.amount, 0);

export const categoryBreakdown = (transactions: Transaction[]) => {
  const debits = transactions.filter((transaction) => transaction.type === "debit");
  const total = debits.reduce((sum, item) => sum + item.amount, 0);

  return Object.entries(
    debits.reduce<Record<string, number>>((acc, item) => {
      acc[item.category] = (acc[item.category] ?? 0) + item.amount;
      return acc;
    }, {})
  ).map(([label, value]) => ({
    label,
    value,
    percentage: total ? Math.round((value / total) * 100) : 0
  }));
};

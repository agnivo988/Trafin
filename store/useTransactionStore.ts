import { create } from "zustand";

import { demoTransactions } from "@/utils/constants";
import { Transaction } from "@/utils/types";

interface TransactionState {
  transactions: Transaction[];
  setTransactions: (transactions: Transaction[]) => void;
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (transactionId: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (transactionId: string) => void;
}

export const useTransactionStore = create<TransactionState>((set) => ({
  transactions: demoTransactions,
  setTransactions: (transactions) => set({ transactions }),
  addTransaction: (transaction) =>
    set((state) => ({ transactions: [transaction, ...state.transactions] })),
  updateTransaction: (transactionId, updates) =>
    set((state) => ({
      transactions: state.transactions.map((transaction) =>
        transaction.id === transactionId ? { ...transaction, ...updates } : transaction
      )
    })),
  deleteTransaction: (transactionId) =>
    set((state) => ({
      transactions: state.transactions.filter((transaction) => transaction.id !== transactionId)
    }))
}));

export const selectTransactions = (state: TransactionState) => state.transactions;

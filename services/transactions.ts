import { api } from "@/services/api";
import { Transaction } from "@/utils/types";

export const fetchTransactions = async () => {
  const response = await api.get("/transactions");
  return response.data as Transaction[];
};

export const createTransaction = async (payload: Omit<Transaction, "id">) => {
  const response = await api.post("/transactions", payload);
  return response.data as Transaction;
};

export const removeTransaction = async (transactionId: string) => {
  await api.delete(`/transactions/${transactionId}`);
};

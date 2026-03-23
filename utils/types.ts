export type PlanType = "free" | "premium" | "business";

export type SubscriptionStatus = "active" | "past_due" | "cancelled" | "trial";

export type TransactionCategory =
  | "Food"
  | "Bills"
  | "Travel"
  | "Shopping"
  | "Transfer"
  | "Entertainment"
  | "Health"
  | "Others";

export type PaymentChannel = "UPI" | "BANK" | "CARD" | "WALLET" | "CASH";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  planType: PlanType;
  subscriptionStatus: SubscriptionStatus;
  monthlyLimit: number | null;
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  category: TransactionCategory;
  type: "debit" | "credit";
  note?: string;
  date: string;
  merchant?: string;
  channel: PaymentChannel;
  source: "manual" | "sms";
}

export interface GroupMember {
  id: string;
  userId: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface SplitEntry {
  memberId: string;
  amount: number;
  settled: boolean;
}

export interface Group {
  id: string;
  name: string;
  createdBy: string;
  members: GroupMember[];
  balances: Record<string, number>;
  splits: {
    id: string;
    payerId: string;
    amount: number;
    title: string;
    splitBetween: SplitEntry[];
    createdAt: string;
  }[];
}

export interface Insight {
  title: string;
  description: string;
  tone: "good" | "warning" | "neutral";
}

export interface SMSParseResult {
  amount: number;
  merchant: string;
  date: string;
  category: TransactionCategory;
  channel: PaymentChannel;
  confidence: number;
}

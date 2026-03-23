import { Group, Insight, Transaction, User } from "@/utils/types";

export const PLAN_LIMITS = {
  free: { transactions: 50, groups: 2, groupSize: 10 },
  premium: { transactions: null, groups: null, groupSize: 20 },
  business: { transactions: null, groups: null, groupSize: 50 }
} as const;

export const PLAN_PRICING = {
  free: { label: "Free", amount: 0 },
  premium: { label: "Premium", amount: 99 },
  business: { label: "Business", amount: 299 }
} as const;

export const demoUser: User = {
  id: "user_1",
  name: "Aarav Sharma",
  email: "aarav@smartexpense.app",
  phone: "+91 9876543210",
  planType: "premium",
  subscriptionStatus: "active",
  monthlyLimit: null
};

export const demoTransactions: Transaction[] = [
  {
    id: "txn_1",
    userId: "user_1",
    amount: 1249,
    category: "Food",
    type: "debit",
    note: "Dinner at Smoke House Deli",
    date: "2026-03-20T18:45:00.000Z",
    merchant: "Smoke House Deli",
    channel: "UPI",
    source: "sms"
  },
  {
    id: "txn_2",
    userId: "user_1",
    amount: 499,
    category: "Entertainment",
    type: "debit",
    note: "OTT renewal",
    date: "2026-03-18T10:00:00.000Z",
    merchant: "Netflix",
    channel: "CARD",
    source: "sms"
  },
  {
    id: "txn_3",
    userId: "user_1",
    amount: 2800,
    category: "Travel",
    type: "debit",
    note: "Uber intercity",
    date: "2026-03-17T08:10:00.000Z",
    merchant: "Uber",
    channel: "WALLET",
    source: "manual"
  },
  {
    id: "txn_4",
    userId: "user_1",
    amount: 18000,
    category: "Bills",
    type: "credit",
    note: "Salary credit",
    date: "2026-03-01T05:30:00.000Z",
    merchant: "Employer Pvt Ltd",
    channel: "BANK",
    source: "sms"
  }
];

export const demoGroups: Group[] = [
  {
    id: "grp_1",
    name: "Goa Trip",
    createdBy: "user_1",
    members: [
      { id: "gm_1", userId: "user_1", name: "Aarav", email: "aarav@smartexpense.app" },
      { id: "gm_2", userId: "user_2", name: "Ishita", email: "ishita@example.com" },
      { id: "gm_3", userId: "user_3", name: "Kabir", email: "kabir@example.com" }
    ],
    balances: {
      user_1: 2200,
      user_2: -1200,
      user_3: -1000
    },
    splits: [
      {
        id: "split_1",
        payerId: "user_1",
        amount: 3600,
        title: "Beach resort cab",
        createdAt: "2026-03-21T11:30:00.000Z",
        splitBetween: [
          { memberId: "user_1", amount: 1200, settled: true },
          { memberId: "user_2", amount: 1200, settled: false },
          { memberId: "user_3", amount: 1200, settled: false }
        ]
      }
    ]
  }
];

export const demoInsights: Insight[] = [
  {
    title: "UPI spends spiked 18%",
    description: "Food delivery and weekend transfers are driving most of the increase this month.",
    tone: "warning"
  },
  {
    title: "Bills remain stable",
    description: "Recurring utilities are within your expected monthly range.",
    tone: "good"
  },
  {
    title: "Best day to save",
    description: "You usually overspend on Fridays. Setting a smart alert can help cap that trend.",
    tone: "neutral"
  }
];

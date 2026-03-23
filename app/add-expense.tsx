import { useMemo, useState } from "react";
import { Switch, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";

import { AnimatedPressable } from "@/components/AnimatedPressable";
import { BottomSheet } from "@/components/BottomSheet";
import { Screen } from "@/components/Screen";
import { useTransactionStore } from "@/store/useTransactionStore";
import { useUserStore } from "@/store/useUserStore";
import { PLAN_LIMITS } from "@/utils/constants";
import { TransactionCategory } from "@/utils/types";

const categories: TransactionCategory[] = [
  "Food",
  "Bills",
  "Travel",
  "Shopping",
  "Transfer",
  "Entertainment",
  "Health",
  "Others"
];

export default function AddExpenseScreen() {
  const router = useRouter();
  const addTransaction = useTransactionStore((state) => state.addTransaction);
  const transactions = useTransactionStore((state) => state.transactions);
  const planType = useUserStore((state) => state.user?.planType ?? "free");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState<TransactionCategory>("Food");
  const [splitEnabled, setSplitEnabled] = useState(false);

  const canCreateTransaction = useMemo(() => {
    const transactionLimit = PLAN_LIMITS[planType].transactions;
    return transactionLimit === null || transactions.length < transactionLimit;
  }, [planType, transactions.length]);

  const saveExpense = () => {
    if (!amount || !canCreateTransaction) {
      return;
    }

    addTransaction({
      id: `txn_${Date.now()}`,
      userId: "user_1",
      amount: Number(amount),
      category,
      type: "debit",
      note: notes,
      date: new Date().toISOString(),
      merchant: notes || "Manual entry",
      channel: "UPI",
      source: "manual"
    });
    router.replace(splitEnabled ? "/split" : "/");
  };

  return (
    <Screen withBottomNav={false}>
      <BottomSheet visible onClose={() => router.back()}>
        <Text className="text-2xl font-bold text-white">Add expense</Text>
        <Text className="mt-2 text-sm text-slate-400">
          Capture cash, UPI, card, or shared payments in one polished flow.
        </Text>

        <View className="mt-6 rounded-[26px] border border-white/10 bg-white/8 px-4">
          <TextInput
            value={amount}
            onChangeText={setAmount}
            placeholder="Amount"
            keyboardType="numeric"
            placeholderTextColor="#64748B"
            className="py-4 text-4xl font-bold text-white"
          />
        </View>

        <View className="mt-4">
          <Text className="mb-3 text-sm text-slate-300">Category</Text>
          <View className="flex-row flex-wrap gap-3">
            {categories.map((item) => (
              <AnimatedPressable
                key={item}
                onPress={() => setCategory(item)}
                className={`rounded-full px-4 py-3 ${category === item ? "bg-indigo-500" : "bg-white/8"}`}
              >
                <Text className="text-sm text-white">{item}</Text>
              </AnimatedPressable>
            ))}
          </View>
        </View>

        <View className="mt-4 rounded-[26px] border border-white/10 bg-white/8 px-4">
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Notes or merchant"
            placeholderTextColor="#64748B"
            className="py-4 text-base text-white"
          />
        </View>

        <View className="mt-5 flex-row items-center justify-between rounded-[26px] bg-white/8 px-4 py-4">
          <View>
            <Text className="text-base font-semibold text-white">Split this expense</Text>
            <Text className="mt-1 text-xs text-slate-400">Turn this into a group split after saving.</Text>
          </View>
          <Switch value={splitEnabled} onValueChange={setSplitEnabled} />
        </View>

        {!canCreateTransaction ? (
          <Text className="mt-4 text-sm text-amber-300">
            Your current plan reached the monthly transaction cap. Upgrade to continue.
          </Text>
        ) : null}

        <AnimatedPressable
          onPress={saveExpense}
          className={`mt-6 items-center rounded-[26px] py-4 ${canCreateTransaction ? "bg-cyan-400" : "bg-slate-600"}`}
        >
          <Text className="text-base font-bold text-slate-950">
            {splitEnabled ? "Save and open split" : "Save expense"}
          </Text>
        </AnimatedPressable>
      </BottomSheet>
    </Screen>
  );
}

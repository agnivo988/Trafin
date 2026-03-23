import { BellDot, Search, Sparkles } from "lucide-react-native";
import { Text, TextInput, View } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

import { FloatingActionButton } from "@/components/FloatingActionButton";
import { GlassCard } from "@/components/GlassCard";
import { PlanBadge } from "@/components/PlanBadge";
import { Screen } from "@/components/Screen";
import { TransactionRow } from "@/components/TransactionRow";
import { useTransactionStore } from "@/store/useTransactionStore";
import { selectPlan, useUserStore } from "@/store/useUserStore";
import { formatINR } from "@/utils/currency";
import { categoryBreakdown, calculateMonthlySpend } from "@/utils/insights";

export default function DashboardScreen() {
  const plan = useUserStore(selectPlan);
  const user = useUserStore((state) => state.user);
  const transactions = useTransactionStore((state) => state.transactions);
  const deleteTransaction = useTransactionStore((state) => state.deleteTransaction);
  const totalSpend = calculateMonthlySpend(transactions);
  const breakdown = categoryBreakdown(transactions).slice(0, 3);

  return (
    <Screen>
      <Animated.View entering={FadeInUp.duration(400)} className="flex-row items-center justify-between">
        <View>
          <Text className="text-slate-300">Welcome back</Text>
          <Text className="mt-1 text-3xl font-bold text-white">{user?.name?.split(" ")[0]}</Text>
        </View>
        <View className="flex-row items-center gap-3">
          <PlanBadge planType={plan} />
          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
            <BellDot color="#FFFFFF" size={20} />
          </View>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(450)} className="mt-5">
        <GlassCard>
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm text-slate-300">This month</Text>
              <Text className="mt-2 text-4xl font-bold text-white">{formatINR(totalSpend)}</Text>
            </View>
            <View className="rounded-full bg-emerald-400/15 px-3 py-2">
              <Text className="text-sm font-medium text-emerald-300">+12% healthier than Feb</Text>
            </View>
          </View>

          <View className="mt-5 flex-row gap-3">
            {breakdown.map((item) => (
              <View key={item.label} className="flex-1 rounded-2xl bg-white/8 p-3">
                <Text className="text-xs text-slate-400">{item.label}</Text>
                <Text className="mt-2 text-lg font-bold text-white">{item.percentage}%</Text>
                <Text className="mt-1 text-xs text-slate-400">{formatINR(item.value)}</Text>
              </View>
            ))}
          </View>
        </GlassCard>
      </Animated.View>

      <View className="mt-5 flex-row items-center rounded-[24px] border border-white/10 bg-white/8 px-4 py-1">
        <Search color="#94A3B8" size={18} />
        <TextInput
          placeholder="Search merchants or notes"
          placeholderTextColor="#64748B"
          className="ml-3 flex-1 py-3 text-white"
        />
      </View>

      <GlassCard className="mt-5">
        <View className="flex-row items-center justify-between">
          <View className="flex-1 pr-4">
            <Text className="text-lg font-semibold text-white">Smart tracker</Text>
            <Text className="mt-1 text-sm text-slate-400">
              SMS-based UPI parsing and auto-categorization stay active on Premium and Business.
            </Text>
          </View>
          <Sparkles color="#67E8F9" size={18} />
        </View>
      </GlassCard>

      <View className="mt-6">
        <Text className="mb-3 text-lg font-semibold text-white">Recent activity</Text>
        {transactions.map((transaction) => (
          <TransactionRow
            key={transaction.id}
            transaction={transaction}
            onDelete={() => deleteTransaction(transaction.id)}
          />
        ))}
      </View>

      <FloatingActionButton />
    </Screen>
  );
}

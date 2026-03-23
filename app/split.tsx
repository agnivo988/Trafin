import { ArrowRightLeft, UsersRound } from "lucide-react-native";
import { Text, View } from "react-native";

import { AnimatedPressable } from "@/components/AnimatedPressable";
import { GlassCard } from "@/components/GlassCard";
import { Screen } from "@/components/Screen";
import { useGroupStore } from "@/store/useGroupStore";
import { formatINR } from "@/utils/currency";

export default function SplitScreen() {
  const groups = useGroupStore((state) => state.groups);

  return (
    <Screen>
      <Text className="text-3xl font-bold text-white">Split smarter</Text>
      <Text className="mt-2 text-sm text-slate-400">
        Simpler than traditional debt ledgers. Clear balances, friendly reminders, fast settlement.
      </Text>

      {groups.map((group) => (
        <GlassCard key={group.id} className="mt-5">
          <View className="flex-row items-start justify-between">
            <View>
              <Text className="text-xl font-semibold text-white">{group.name}</Text>
              <Text className="mt-1 text-sm text-slate-400">{group.members.length} members</Text>
            </View>
            <View className="rounded-2xl bg-cyan-400/15 p-3">
              <UsersRound color="#67E8F9" size={18} />
            </View>
          </View>

          <View className="mt-5 gap-3">
            {group.members.map((member) => {
              const balance = group.balances[member.userId] ?? 0;
              return (
                <View key={member.id} className="flex-row items-center justify-between rounded-2xl bg-white/8 px-4 py-3">
                  <View>
                    <Text className="text-base font-medium text-white">{member.name}</Text>
                    <Text className="text-xs text-slate-400">{member.email}</Text>
                  </View>
                  <Text className={`text-sm font-semibold ${balance >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
                    {balance >= 0 ? "Gets back " : "Owes "}
                    {formatINR(Math.abs(balance))}
                  </Text>
                </View>
              );
            })}
          </View>

          <AnimatedPressable className="mt-5 flex-row items-center justify-center rounded-[24px] bg-indigo-500 px-4 py-4">
            <ArrowRightLeft color="#FFFFFF" size={18} />
            <Text className="ml-2 font-semibold text-white">Settle up</Text>
          </AnimatedPressable>
        </GlassCard>
      ))}
    </Screen>
  );
}

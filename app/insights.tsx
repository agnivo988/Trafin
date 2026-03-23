import { BellRing, ShieldCheck, Sparkles } from "lucide-react-native";
import { Text, View } from "react-native";

import { GlassCard } from "@/components/GlassCard";
import { InsightChart } from "@/components/InsightChart";
import { Screen } from "@/components/Screen";
import { useTransactionStore } from "@/store/useTransactionStore";
import { demoInsights } from "@/utils/constants";
import { categoryBreakdown } from "@/utils/insights";

export default function InsightsScreen() {
  const transactions = useTransactionStore((state) => state.transactions);
  const chartData = categoryBreakdown(transactions);

  return (
    <Screen>
      <Text className="text-3xl font-bold text-white">Insights</Text>
      <Text className="mt-2 text-sm text-slate-400">
        AI-like monthly patterns, anomaly cues, and premium nudges without overwhelming the user.
      </Text>

      <View className="mt-5">
        <InsightChart items={chartData} />
      </View>

      <View className="mt-5 gap-4">
        {demoInsights.map((insight) => (
          <GlassCard key={insight.title}>
            <View className="flex-row">
              <View className="mr-4 mt-1 rounded-2xl bg-white/10 p-3">
                {insight.tone === "good" ? (
                  <ShieldCheck color="#86EFAC" size={18} />
                ) : insight.tone === "warning" ? (
                  <BellRing color="#FCD34D" size={18} />
                ) : (
                  <Sparkles color="#67E8F9" size={18} />
                )}
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-white">{insight.title}</Text>
                <Text className="mt-2 text-sm leading-6 text-slate-300">{insight.description}</Text>
              </View>
            </View>
          </GlassCard>
        ))}
      </View>
    </Screen>
  );
}

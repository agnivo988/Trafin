import { Text, View } from "react-native";

import { formatINR } from "@/utils/currency";

export function InsightChart({
  items
}: {
  items: { label: string; value: number; percentage: number }[];
}) {
  return (
    <View className="rounded-[28px] border border-white/10 bg-white/8 p-4">
      <Text className="text-lg font-semibold text-white">Category breakdown</Text>
      <View className="mt-4 gap-4">
        {items.map((item, index) => (
          <View key={item.label}>
            <View className="mb-1 flex-row items-center justify-between">
              <Text className="text-sm text-slate-200">{item.label}</Text>
              <Text className="text-sm text-slate-400">{formatINR(item.value)}</Text>
            </View>
            <View className="h-3 overflow-hidden rounded-full bg-white/10">
              <View
                className="h-full rounded-full"
                style={{
                  width: `${Math.max(item.percentage, 8)}%`,
                  backgroundColor: ["#60A5FA", "#818CF8", "#22D3EE", "#F472B6"][index % 4]
                }}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

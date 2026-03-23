import { Crown, Sparkles, Building2 } from "lucide-react-native";
import { Text, View } from "react-native";

import { PlanType } from "@/utils/types";

const planMap = {
  free: { label: "Free", icon: Sparkles, color: "#CBD5E1" },
  premium: { label: "Premium", icon: Crown, color: "#FACC15" },
  business: { label: "Business", icon: Building2, color: "#6EE7F9" }
} as const;

export function PlanBadge({ planType }: { planType: PlanType }) {
  const item = planMap[planType];
  const Icon = item.icon;

  return (
    <View className="flex-row items-center self-start rounded-full border border-white/10 bg-white/10 px-3 py-1.5">
      <Icon color={item.color} size={14} />
      <Text className="ml-2 text-xs font-semibold text-white">{item.label}</Text>
    </View>
  );
}

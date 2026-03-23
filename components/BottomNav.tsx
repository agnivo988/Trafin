import { House, UsersRound, BarChart3, UserRound } from "lucide-react-native";
import { usePathname, useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AnimatedPressable } from "@/components/AnimatedPressable";

const items = [
  { label: "Home", icon: House, route: "/" },
  { label: "Split", icon: UsersRound, route: "/split" },
  { label: "Insights", icon: BarChart3, route: "/insights" },
  { label: "Profile", icon: UserRound, route: "/profile" }
];

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <View className="absolute bottom-6 left-4 right-4 flex-row rounded-[28px] border border-white/10 bg-[#0E1629]/90 px-3 py-3">
      {items.map((item) => {
        const active = pathname === item.route;
        const Icon = item.icon;

        return (
          <AnimatedPressable
            key={item.route}
            className={`flex-1 items-center rounded-2xl py-3 ${active ? "bg-white/10" : ""}`}
            onPress={() => router.replace(item.route as never)}
          >
            <Icon color={active ? "#6EE7F9" : "#A7B0CA"} size={20} />
            <Text className={`mt-1 text-xs ${active ? "text-cyan-200" : "text-slate-400"}`}>
              {item.label}
            </Text>
          </AnimatedPressable>
        );
      })}
    </View>
  );
}

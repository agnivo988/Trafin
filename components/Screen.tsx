import { PropsWithChildren } from "react";
import { ScrollView, StatusBar, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import { BottomNav } from "@/components/BottomNav";

export function Screen({
  children,
  withBottomNav = true
}: PropsWithChildren<{ withBottomNav?: boolean }>) {
  return (
    <LinearGradient colors={["#09101F", "#151B40", "#11325D"]} className="flex-1">
      <SafeAreaView className="flex-1">
        <StatusBar barStyle="light-content" />
        <ScrollView
          contentContainerStyle={{ paddingBottom: withBottomNav ? 130 : 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-5 pt-3">{children}</View>
        </ScrollView>
        {withBottomNav ? <BottomNav /> : null}
      </SafeAreaView>
    </LinearGradient>
  );
}

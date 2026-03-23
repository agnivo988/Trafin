import { PropsWithChildren } from "react";
import { View, ViewProps } from "react-native";
import { BlurView } from "expo-blur";

export function GlassCard({
  children,
  className,
  ...props
}: PropsWithChildren<ViewProps & { className?: string }>) {
  return (
    <View className={`overflow-hidden rounded-[28px] border border-white/10 shadow-glass ${className ?? ""}`} {...props}>
      <BlurView intensity={35} tint="dark">
        <View className="bg-white/8 p-4">{children}</View>
      </BlurView>
    </View>
  );
}

import { PropsWithChildren, useEffect } from "react";
import { Pressable, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from "react-native-reanimated";

export function BottomSheet({
  visible,
  onClose,
  children
}: PropsWithChildren<{ visible: boolean; onClose: () => void }>) {
  const progress = useSharedValue(visible ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(visible ? 1 : 0, { duration: 250 });
  }, [progress, visible]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(progress.value, [0, 1], [500, 0]) }]
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1])
  }));

  if (!visible) {
    return null;
  }

  return (
    <View className="absolute inset-0 justify-end">
      <Animated.View style={backdropStyle} className="absolute inset-0 bg-black/50">
        <Pressable className="flex-1" onPress={onClose} />
      </Animated.View>
      <Animated.View
        style={sheetStyle}
        className="rounded-t-[32px] border border-white/10 bg-[#0F172A] px-5 pb-10 pt-4"
      >
        <View className="mb-5 self-center rounded-full bg-white/15 px-8 py-1" />
        {children}
      </Animated.View>
    </View>
  );
}

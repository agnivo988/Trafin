import { Plus } from "lucide-react-native";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";

import { AnimatedPressable } from "@/components/AnimatedPressable";

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

export function FloatingActionButton() {
  const router = useRouter();
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withRepeat(withTiming(-8, { duration: 1800 }), -1, true);
  }, [translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }]
  }));

  return (
    <Animated.View entering={FadeInDown.delay(250)} style={animatedStyle} className="absolute bottom-28 right-6">
      <AnimatedPressable onPress={() => router.push("/add-expense")}>
        <AnimatedGradient
          colors={["#4F46E5", "#2563EB", "#22D3EE"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="h-16 w-16 items-center justify-center rounded-full shadow-glass"
        >
          <Plus color="#FFFFFF" size={28} />
        </AnimatedGradient>
      </AnimatedPressable>
    </Animated.View>
  );
}

import { PropsWithChildren } from "react";
import { Pressable, PressableProps, StyleProp, ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

const AnimatedPressableBase = Animated.createAnimatedComponent(Pressable);

export function AnimatedPressable({
  children,
  className,
  style,
  ...props
}: PropsWithChildren<PressableProps & { className?: string }>) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <AnimatedPressableBase
      {...props}
      className={className}
      style={[style as StyleProp<ViewStyle>, animatedStyle]}
      onPressIn={(event) => {
        scale.value = withSpring(0.98, { damping: 18, stiffness: 180 });
        props.onPressIn?.(event);
      }}
      onPressOut={(event) => {
        scale.value = withSpring(1, { damping: 18, stiffness: 180 });
        props.onPressOut?.(event);
      }}
    >
      {children}
    </AnimatedPressableBase>
  );
}

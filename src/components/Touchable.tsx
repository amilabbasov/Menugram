import type { ReactNode } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const spring = { damping: 20, stiffness: 400 };

type Props = Omit<PressableProps, 'style' | 'children'> & {
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
  /** How far it shrinks while pressed. Large surfaces need less. */
  pressedScale?: number;
};

/** A button that gently shrinks under the finger. */
export function Touchable({ style, pressedScale = 0.96, ...props }: Props) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...props}
      onPressIn={() => scale.set(withSpring(pressedScale, spring))}
      onPressOut={() => scale.set(withSpring(1, spring))}
      style={[style, animatedStyle]}
    />
  );
}

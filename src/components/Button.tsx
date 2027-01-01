import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, space, text } from '@/theme';

type Props = { label: string; onPress: () => void; secondary?: boolean };

export function Button({ label, onPress, secondary }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    paddingHorizontal: space.m,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius,
    backgroundColor: colors.accent,
  },
  secondary: { backgroundColor: colors.fill },
  pressed: { opacity: 0.6 },
  label: { ...text.body, fontWeight: '600', color: colors.onAccent },
  secondaryLabel: { color: colors.text },
});

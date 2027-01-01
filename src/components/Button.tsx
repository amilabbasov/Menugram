import { StyleSheet, Text } from 'react-native';

import { radius, space, themed, useTheme } from '@/theme';

import { Touchable } from './Touchable';

type Props = {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  /** Replaces the accent color. */
  color?: { background: string; text: string };
};

export function Button({ label, onPress, secondary, color }: Props) {
  const styles = useStyles();
  const { colors } = useTheme();
  const tint = secondary
    ? { background: colors.fill, text: colors.text }
    : (color ?? { background: colors.accent, text: colors.onAccent });

  return (
    <Touchable onPress={onPress} style={[styles.button, { backgroundColor: tint.background }]}>
      <Text style={[styles.label, { color: tint.text }]}>{label}</Text>
    </Touchable>
  );
}

const useStyles = themed(({ text }) =>
  StyleSheet.create({
    button: {
      minHeight: 54,
      paddingHorizontal: space.l,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.full,
    },
    label: { ...text.body, fontWeight: '600' },
  }),
);

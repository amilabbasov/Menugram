import { StyleSheet, Text } from 'react-native';

import { radius, themed } from '@/theme';

import { Touchable } from './Touchable';

type Props = { label: string; selected: boolean; onPress: () => void };

export function Chip({ label, selected, onPress }: Props) {
  const styles = useStyles();
  return (
    <Touchable
      accessibilityState={{ selected }}
      hitSlop={{ top: 4, bottom: 4 }}
      onPress={onPress}
      style={[styles.chip, selected && styles.selected]}>
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
    </Touchable>
  );
}

const useStyles = themed(({ colors, text }) =>
  StyleSheet.create({
    chip: {
      minHeight: 40,
      paddingHorizontal: 16,
      justifyContent: 'center',
      borderRadius: radius.full,
      backgroundColor: colors.fill,
    },
    selected: { backgroundColor: colors.text },
    label: { ...text.small, fontWeight: '600', color: colors.text },
    selectedLabel: { color: colors.background },
  }),
);

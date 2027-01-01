import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { StyleSheet } from 'react-native';

import { colors } from '@/theme';

import { Touchable } from './Touchable';

type Props = {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress: () => void;
};

export function IconButton({ icon, label, onPress }: Props) {
  return (
    <Touchable accessibilityLabel={label} onPress={onPress} pressedScale={0.85} style={styles.button}>
      <Ionicons name={icon} size={20} color={colors.muted} />
    </Touchable>
  );
}

const styles = StyleSheet.create({
  button: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});

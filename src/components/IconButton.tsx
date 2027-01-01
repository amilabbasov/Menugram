import type { ComponentProps } from 'react';
import { StyleSheet } from 'react-native';

import { useTheme } from '@/theme';

import { Icon } from './Icon';
import { Touchable } from './Touchable';

type Props = {
  icon: ComponentProps<typeof Icon>['name'];
  label: string;
  onPress: () => void;
  color?: string;
  disabled?: boolean;
};

export function IconButton({ icon, label, onPress, color, disabled }: Props) {
  const { colors } = useTheme();
  return (
    <Touchable
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      pressedScale={0.85}
      style={[styles.button, disabled && styles.disabled]}>
      <Icon name={icon} size={22} color={color ?? colors.muted} />
    </Touchable>
  );
}

const styles = StyleSheet.create({
  disabled: { opacity: 0.35 },
  button: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});

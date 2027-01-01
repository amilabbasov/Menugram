import type { ComponentProps } from 'react';
import { StyleSheet } from 'react-native';

import { useTheme } from '@/theme';

import { Icon } from './Icon';
import { Touchable } from './Touchable';

type Props = {
  icon: ComponentProps<typeof Icon>['name'];
  label: string;
  onPress: () => void;
};

export function IconButton({ icon, label, onPress }: Props) {
  const { colors } = useTheme();
  return (
    <Touchable accessibilityLabel={label} onPress={onPress} pressedScale={0.85} style={styles.button}>
      <Icon name={icon} size={20} color={colors.muted} />
    </Touchable>
  );
}

const styles = StyleSheet.create({
  button: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});

import type { ComponentProps, ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useStrings } from '@/settings';
import { radius, space, themed, useTheme } from '@/theme';

import { Icon } from './Icon';
import { IconButton } from './IconButton';

type Props = {
  name: string;
  detail?: string;
  icon: ComponentProps<typeof Icon>['name'];
  checked: boolean;
  crossedOut?: boolean;
  onPress: () => void;
  /** Only for items on the list. */
  item?: { amount: string; onAmountPress: () => void; onRemove: () => void };
  /** The amount editor, when open. */
  children?: ReactNode;
};

export function ShoppingRow(props: Props) {
  const { name, detail, icon, checked, crossedOut, onPress, item, children } = props;
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useStrings();

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked }}
          onPress={onPress}
          style={({ pressed }) => [styles.main, pressed && styles.pressed]}>
          <Icon name={icon} size={26} color={checked ? colors.tint : colors.muted} />
          <View style={styles.texts}>
            <Text style={[styles.name, crossedOut && styles.crossedOut]}>{name}</Text>
            {detail && <Text style={styles.detail}>{detail}</Text>}
          </View>
        </Pressable>
        {item && (
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${t.amount}: ${name}, ${item.amount}`}
              accessibilityState={{ expanded: Boolean(children) }}
              hitSlop={{ top: 6, bottom: 6 }}
              onPress={item.onAmountPress}
              style={({ pressed }) => [
                styles.amount,
                Boolean(children) && styles.open,
                pressed && styles.pressed,
              ]}>
              <Text style={[styles.amountText, !item.amount && styles.noAmount]}>
                {item.amount || t.amount}
              </Text>
            </Pressable>
            <IconButton icon="close" label={`${t.remove}: ${name}`} onPress={item.onRemove} />
          </>
        )}
      </View>
      {children}
    </View>
  );
}

const useStyles = themed(({ colors, text }) =>
  StyleSheet.create({
    container: { borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.line },
    // The cross lines up with the edge of the screen.
    row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', marginRight: -14 },
    main: { flex: 1, minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12 },
    pressed: { opacity: 0.5 },
    texts: { flex: 1, paddingVertical: space.s },
    name: text.body,
    crossedOut: { color: colors.muted, textDecorationLine: 'line-through' },
    detail: text.small,
    amount: {
      maxWidth: '45%',
      minHeight: 36,
      justifyContent: 'center',
      paddingHorizontal: 12,
      marginLeft: space.s,
      borderRadius: radius.full,
      borderWidth: 1,
      borderColor: 'transparent',
      backgroundColor: colors.fill,
    },
    open: { borderColor: colors.tint },
    amountText: { ...text.small, fontWeight: '600', color: colors.text },
    noAmount: { fontWeight: '400', color: colors.muted },
  }),
);

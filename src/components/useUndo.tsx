import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useStrings } from '@/settings';
import { radius, space, themed } from '@/theme';

import { Touchable } from './Touchable';

const VISIBLE_MS = 6000;

/** Offers to take back a removal for a few seconds. Render `undoBar` over the screen. */
export function useUndo() {
  const styles = useStyles();
  const { t } = useStrings();
  const { bottom } = useSafeAreaInsets();
  const [pending, setPending] = useState<{ message: string; restore: () => void } | null>(null);

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => setPending(null), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [pending]);

  const undoBar = pending && (
    <Animated.View
      entering={FadeInDown.duration(200)}
      exiting={FadeOutDown.duration(150)}
      accessibilityLiveRegion="polite"
      style={[styles.bar, { bottom: bottom + space.m }]}>
      <Text numberOfLines={1} style={styles.message}>
        {pending.message}
      </Text>
      <Touchable
        onPress={() => {
          pending.restore();
          setPending(null);
        }}
        style={styles.button}>
        <Text style={styles.action}>{t.undo}</Text>
      </Touchable>
    </Animated.View>
  );

  return {
    offerUndo: (message: string, restore: () => void) => setPending({ message, restore }),
    undoBar,
  };
}

const useStyles = themed(({ colors, text }) =>
  StyleSheet.create({
    bar: {
      position: 'absolute',
      left: space.m,
      right: space.m,
      flexDirection: 'row',
      alignItems: 'center',
      paddingLeft: 20,
      paddingRight: space.xs,
      borderRadius: radius.full,
      backgroundColor: colors.text,
    },
    message: { ...text.small, flex: 1, color: colors.background },
    button: { minHeight: 52, justifyContent: 'center', paddingHorizontal: space.m },
    action: { ...text.small, fontWeight: '700', color: colors.background },
  }),
);

import { router } from 'expo-router';
import { useEffect, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  FadeOutUp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import type { Recipe } from '@/recipes';
import { useStrings } from '@/settings';
import { radius, space, themed, useTheme } from '@/theme';

import { Icon } from './Icon';
import { Touchable } from './Touchable';
import { TypeIcon } from './TypeIcon';

const CHANGE_SIZE = 48;
const PICTURE_SIZE = 116;

type Props = {
  recipe: Recipe;
  /** Missing when there is no other dish to offer. */
  onChange?: () => void;
};

/** One dish of today's menu. Its text slides and the icon turns when the dish changes. */
export function DishCard({ recipe, onChange }: Props) {
  const styles = useStyles();
  const { colors, typeColors } = useTheme();
  const { t, local } = useStrings();
  const color = typeColors[recipe.type];
  const turns = useSharedValue(0);
  const shownId = useRef(recipe.id);

  useEffect(() => {
    if (shownId.current === recipe.id) return;
    shownId.current = recipe.id;
    turns.set((value) => withSpring(Math.round(value) + 1, { damping: 18, stiffness: 120 }));
  }, [recipe.id, turns]);

  const turnStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${turns.value * 360}deg` }],
  }));

  return (
    <View style={styles.container}>
      <Touchable
        onPress={() => router.push(`/recipe/${recipe.id}`)}
        pressedScale={0.98}
        style={[styles.card, { backgroundColor: color.surface }]}>
        <View style={styles.picture}>
          <TypeIcon type={recipe.type} size={PICTURE_SIZE} color={color.strong} />
        </View>
        <Text style={[styles.type, { color: color.strong }]}>{t.types[recipe.type]}</Text>
        <Animated.View
          key={recipe.id}
          entering={FadeInDown.duration(280)}
          exiting={FadeOutUp.duration(140)}>
          <Text numberOfLines={2} style={styles.title}>
            {local(recipe.title)}
          </Text>
          <Text style={styles.summary}>{t.summary(recipe.minutes, recipe.servings)}</Text>
        </Animated.View>
      </Touchable>
      <View style={styles.changeArea}>
        <Touchable
          disabled={!onChange}
          accessibilityState={{ disabled: !onChange }}
          accessibilityLabel={`${t.change}: ${t.types[recipe.type]}`}
          onPress={onChange}
          pressedScale={0.88}
          style={[styles.change, !onChange && styles.disabled]}>
          <Animated.View style={turnStyle}>
            <Icon name="refresh" size={22} color={colors.text} />
          </Animated.View>
        </Touchable>
      </View>
    </View>
  );
}

const useStyles = themed(({ colors, text }) =>
  StyleSheet.create({
    // Cards share the free height of the screen.
    container: { flexGrow: 1 },
    card: {
      flexGrow: 1,
      // Fits a two-line title, so cards keep their size when the dish changes.
      minHeight: 148,
      justifyContent: 'space-between',
      gap: space.m,
      padding: 20,
      borderRadius: radius.l,
      overflow: 'hidden',
    },
    picture: { position: 'absolute', right: -8, bottom: -16, opacity: 0.13 },
    type: { ...text.small, fontWeight: '700', marginRight: CHANGE_SIZE },
    title: { ...text.heading, fontSize: 24, lineHeight: 29, letterSpacing: -0.5 },
    summary: { ...text.small, fontWeight: '500', color: colors.text, marginTop: space.xs },
    changeArea: { position: 'absolute', top: 12, right: 12 },
    disabled: { opacity: 0.4 },
    change: {
      width: CHANGE_SIZE,
      height: CHANGE_SIZE,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.full,
      backgroundColor: colors.background,
    },
  }),
);

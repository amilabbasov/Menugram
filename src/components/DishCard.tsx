import Ionicons from '@expo/vector-icons/Ionicons';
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

import { type Recipe, summary, typeLabels } from '@/recipes';
import { radius, space, text, typeColors } from '@/theme';

import { Touchable } from './Touchable';
import { TypeIcon } from './TypeIcon';

const CHANGE_SIZE = 48;

type Props = { recipe: Recipe; onChange: () => void };

/** One dish of today's menu. Its text slides and the icon turns when the dish changes. */
export function DishCard({ recipe, onChange }: Props) {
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
    <View>
      <Touchable
        onPress={() => router.push(`/recipe/${recipe.id}`)}
        pressedScale={0.98}
        style={[styles.card, { backgroundColor: color.background }]}>
        <View style={styles.type}>
          <TypeIcon type={recipe.type} size={18} color={color.text} />
          <Text style={[styles.label, { color: color.text }]}>{typeLabels[recipe.type]}</Text>
        </View>
        <Animated.View
          key={recipe.id}
          entering={FadeInDown.duration(280)}
          exiting={FadeOutUp.duration(140)}>
          <Text numberOfLines={2} style={[styles.title, { color: color.text }]}>
            {recipe.title.az}
          </Text>
          <Text style={[styles.label, { color: color.text }]}>{summary(recipe)}</Text>
        </Animated.View>
      </Touchable>
      <View style={styles.changeArea}>
        <Touchable
          accessibilityLabel={`Dəyiş: ${typeLabels[recipe.type]}`}
          onPress={onChange}
          pressedScale={0.88}
          style={[styles.change, { backgroundColor: color.soft }]}>
          <Animated.View style={turnStyle}>
            <Ionicons name="refresh" size={22} color={color.strong} />
          </Animated.View>
        </Touchable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    // Fits a two-line title, so cards keep their size when the dish changes.
    minHeight: 134,
    justifyContent: 'center',
    gap: space.xs,
    paddingVertical: space.m,
    paddingLeft: 20,
    paddingRight: 20 + CHANGE_SIZE + space.m,
    borderRadius: radius.l,
    overflow: 'hidden',
  },
  type: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  label: { ...text.small, fontWeight: '500' },
  title: { ...text.heading, lineHeight: 27, marginBottom: space.xs },
  changeArea: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 20,
    justifyContent: 'center',
    pointerEvents: 'box-none',
  },
  change: {
    width: CHANGE_SIZE,
    height: CHANGE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
});

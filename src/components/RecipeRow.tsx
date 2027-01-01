import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { Recipe } from '@/recipes';
import { radius, space, text, typeColors } from '@/theme';

import { Touchable } from './Touchable';
import { TypeIcon } from './TypeIcon';

type Props = { recipe: Recipe; detail: string; action?: ReactNode };

export function RecipeRow({ recipe, detail, action }: Props) {
  const color = typeColors[recipe.type];
  return (
    <View style={styles.row}>
      <Touchable
        onPress={() => router.push(`/recipe/${recipe.id}`)}
        pressedScale={0.98}
        style={styles.main}>
        <View style={[styles.icon, { backgroundColor: color.soft }]}>
          <TypeIcon type={recipe.type} size={24} color={color.strong} />
        </View>
        <View style={styles.texts}>
          <Text style={styles.title}>{recipe.title.az}</Text>
          <Text style={text.small}>{detail}</Text>
        </View>
      </Touchable>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10 },
  icon: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.m,
  },
  texts: { flex: 1, gap: 1 },
  title: { ...text.body, fontWeight: '600', marginRight: space.s },
});

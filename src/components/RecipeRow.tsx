import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Recipe } from '@/recipes';
import { colors, space, text } from '@/theme';

type Props = { recipe: Recipe; detail: string; action?: ReactNode };

export function RecipeRow({ recipe, detail, action }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push(`/recipe/${recipe.id}`)}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}>
        <Text style={styles.title}>{recipe.title.az}</Text>
        <Text style={text.small}>{detail}</Text>
      </Pressable>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  main: { flex: 1, paddingVertical: 14, gap: 2 },
  pressed: { opacity: 0.5 },
  title: { ...text.body, fontWeight: '500', marginRight: space.s },
});

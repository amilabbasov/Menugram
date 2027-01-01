import { router } from 'expo-router';
import { memo, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Recipe } from '@/recipes';
import { useStrings } from '@/settings';
import { radius, space, themed, useTheme } from '@/theme';

import { TypeIcon } from './TypeIcon';

type Props = {
  recipe: Pick<Recipe, 'id' | 'type' | 'title'>;
  detail: string;
  action?: ReactNode;
  /** For a recipe that can no longer be opened. */
  disabled?: boolean;
};

/** Memoized, so a list only renders the rows that changed. */
export const RecipeRow = memo(function RecipeRow({ recipe, detail, action, disabled }: Props) {
  const styles = useStyles();
  const { text, typeColors } = useTheme();
  const { local } = useStrings();
  const color = typeColors[recipe.type];
  return (
    <View style={styles.row}>
      {/* Not a Touchable: an animated style per row makes long lists slow to render. */}
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPress={() => router.push(`/recipe/${recipe.id}`)}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}>
        <View style={[styles.icon, { backgroundColor: color.surface }]}>
          <TypeIcon type={recipe.type} size={24} color={color.strong} />
        </View>
        <View style={styles.texts}>
          <Text style={styles.title}>{local(recipe.title)}</Text>
          <Text style={text.small}>{detail}</Text>
        </View>
      </Pressable>
      {action}
    </View>
  );
});

const useStyles = themed(({ text }) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center' },
    main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10 },
    pressed: { opacity: 0.5 },
    icon: {
      width: 52,
      height: 52,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.m,
    },
    texts: { flex: 1, gap: 1 },
    title: { ...text.body, fontWeight: '600', marginRight: space.s },
  }),
);

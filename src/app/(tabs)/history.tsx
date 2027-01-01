import { SectionList, StyleSheet, Text, View } from 'react-native';

import { IconButton } from '@/components/IconButton';
import { RecipeRow } from '@/components/RecipeRow';
import { dayLabel } from '@/dates';
import type { Recipe } from '@/recipes';
import { useUndo } from '@/components/useUndo';
import { useStrings } from '@/settings';
import { useStore } from '@/store';
import { space, themed, useTheme } from '@/theme';
import { useTabPadding } from '@/useTabPadding';

export default function HistoryScreen() {
  const styles = useStyles();
  const { text } = useTheme();
  const { t, local } = useStrings();
  const padding = useTabPadding();
  const { history, getRecipe, removeFromHistory, restoreHistory } = useStore();
  const { offerUndo, undoBar } = useUndo();

  const sections: { day: string; data: Pick<Recipe, 'id' | 'type' | 'title'>[] }[] = [];
  for (const { recipeId, day, title, type } of history) {
    const recipe = getRecipe(recipeId) ?? (title && type && { id: recipeId, title, type });
    if (!recipe) continue;
    const section = sections.find((item) => item.day === day);
    if (section) section.data.push(recipe);
    else sections.push({ day, data: [recipe] });
  }

  return (
    <View style={styles.screen}>
      <SectionList
        sections={sections}
        keyExtractor={(recipe) => String(recipe.id)}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[styles.content, padding]}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={
          <Text accessibilityRole="header" style={text.title}>
            {t.history}
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            {t.historyEmpty}
          </Text>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.day}>{dayLabel(section.day, t)}</Text>
        )}
        renderItem={({ item, section }) => (
          <RecipeRow
            recipe={item}
            detail={t.types[item.type]}
            disabled={!getRecipe(item.id)}
            action={
              <IconButton
                icon="trash-outline"
                label={`${t.removeFromHistory}: ${local(item.title)}`}
                onPress={() => {
                  removeFromHistory(item.id, section.day);
                  offerUndo(`${t.removed}: ${local(item.title)}`, () => restoreHistory(history));
                }}
              />
            }
          />
        )}
      />
      {undoBar}
    </View>
  );
}

const useStyles = themed(({ colors, text }) =>
  StyleSheet.create({
    screen: { flex: 1 },
    // Room for the undo bar below the last row.
    content: { padding: space.m, paddingBottom: 96 },
    day: { ...text.heading, marginTop: space.l, marginBottom: space.xs },
    empty: { ...text.body, color: colors.muted, marginTop: space.m },
  }),
);

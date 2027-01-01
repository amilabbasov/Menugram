import { SectionList, StyleSheet, Text } from 'react-native';

import { IconButton } from '@/components/IconButton';
import { RecipeRow } from '@/components/RecipeRow';
import { dayLabel } from '@/dates';
import { type Recipe, typeLabels } from '@/recipes';
import { useStore } from '@/store';
import { colors, space, text } from '@/theme';
import { useTabPadding } from '@/useTabPadding';

export default function HistoryScreen() {
  const padding = useTabPadding();
  const { history, getRecipe, removeFromHistory } = useStore();

  const sections: { day: string; data: Pick<Recipe, 'id' | 'type' | 'title'>[] }[] = [];
  for (const { recipeId, day, title, type } of history) {
    const recipe = getRecipe(recipeId) ?? (title && type && { id: recipeId, title, type });
    if (!recipe) continue;
    const section = sections.find((item) => item.day === day);
    if (section) section.data.push(recipe);
    else sections.push({ day, data: [recipe] });
  }

  return (
    <SectionList
      sections={sections}
      keyExtractor={(recipe) => String(recipe.id)}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[styles.content, padding]}
      stickySectionHeadersEnabled={false}
      ListHeaderComponent={
        <Text accessibilityRole="header" style={text.title}>
          Tarixçə
        </Text>
      }
      ListEmptyComponent={
        <Text style={styles.empty}>
          Hələ heç nə yoxdur. Resepti açıb “Bişirdim” düyməsinə bas, burada görünəcək.
        </Text>
      }
      renderSectionHeader={({ section }) => (
        <Text style={styles.day}>{dayLabel(section.day)}</Text>
      )}
      renderItem={({ item, section }) => (
        <RecipeRow
          recipe={item}
          detail={typeLabels[item.type]}
          disabled={!getRecipe(item.id)}
          action={
            <IconButton
              icon="trash-outline"
              label={`Tarixçədən sil: ${item.title.az}`}
              onPress={() => removeFromHistory(item.id, section.day)}
            />
          }
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: space.m },
  day: { ...text.heading, marginTop: space.l, marginBottom: space.xs },
  empty: { ...text.body, color: colors.muted, marginTop: space.m },
});

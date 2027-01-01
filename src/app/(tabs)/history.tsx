import { SectionList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { IconButton } from '@/components/IconButton';
import { RecipeRow } from '@/components/RecipeRow';
import { dayLabel } from '@/dates';
import { type Recipe, typeLabels } from '@/recipes';
import { useStore } from '@/store';
import { colors, space, text } from '@/theme';

export default function HistoryScreen() {
  const { history, getRecipe, removeFromHistory } = useStore();

  const sections: { day: string; data: Recipe[] }[] = [];
  for (const { recipeId, day } of history) {
    const recipe = getRecipe(recipeId);
    if (!recipe) continue;
    const section = sections.find((item) => item.day === day);
    if (section) section.data.push(recipe);
    else sections.push({ day, data: [recipe] });
  }

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <SectionList
        sections={sections}
        keyExtractor={(recipe) => String(recipe.id)}
        contentContainerStyle={styles.content}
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: space.m, paddingTop: space.l },
  day: { ...text.small, fontWeight: '600', color: colors.text, marginTop: space.l },
  empty: { ...text.body, color: colors.muted, marginTop: space.m },
});

import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { dayKey } from '@/dates';
import { cuisineLabel, summary, typeLabels } from '@/recipes';
import { useStore } from '@/store';
import { colors, space, text } from '@/theme';

export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getRecipe, isCookedToday, addToHistory, removeFromHistory } = useStore();
  const recipe = getRecipe(Number(id));

  if (!recipe) return <Text style={styles.notFound}>Resept tapılmadı.</Text>;

  const cooked = isCookedToday(recipe.id);

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={text.title}>
          {recipe.title.az}
        </Text>
        <Text style={styles.summary}>
          {[typeLabels[recipe.type], cuisineLabel(recipe), summary(recipe)].filter(Boolean).join(' · ')}
        </Text>

        <Text accessibilityRole="header" style={styles.heading}>
          Ərzaqlar
        </Text>
        {recipe.ingredients.map(({ name, amount }, index) => (
          <View key={index} style={styles.ingredient}>
            <Text style={styles.name}>{name.az}</Text>
            <Text style={styles.amount}>{amount.az}</Text>
          </View>
        ))}

        <Text accessibilityRole="header" style={styles.heading}>
          Hazırlanması
        </Text>
        {recipe.steps.az.map((step, index) => (
          <View key={index} style={styles.step}>
            <Text style={styles.number}>{index + 1}</Text>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <Button
          secondary={cooked}
          label={cooked ? 'Bu gün bişirilib ✓' : 'Bişirdim'}
          onPress={() =>
            cooked ? removeFromHistory(recipe.id, dayKey()) : addToHistory(recipe.id)
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: space.m },
  summary: { ...text.small, marginTop: space.xs },
  heading: { ...text.heading, marginTop: space.xl, marginBottom: space.s },
  ingredient: {
    flexDirection: 'row',
    gap: space.m,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  name: { ...text.body, flex: 1 },
  amount: { ...text.body, flexShrink: 1, color: colors.muted, textAlign: 'right' },
  step: { flexDirection: 'row', gap: space.s, paddingVertical: space.s },
  number: { ...text.body, minWidth: 20, fontWeight: '600', color: colors.accent },
  stepText: { ...text.body, flex: 1 },
  footer: { padding: space.m, paddingBottom: space.s },
  notFound: { ...text.body, padding: space.l, textAlign: 'center' },
});

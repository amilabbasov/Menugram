import * as Haptics from 'expo-haptics';
import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { dayKey } from '@/dates';
import { cuisineLabel, summary, typeLabels } from '@/recipes';
import { useStore } from '@/store';
import { colors, radius, space, text, typeColors } from '@/theme';

export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getRecipe, isCookedToday, addToHistory, removeFromHistory } = useStore();
  const recipe = getRecipe(Number(id));

  if (!recipe) return <Text style={styles.notFound}>Resept tapılmadı.</Text>;

  const cooked = isCookedToday(recipe.id);
  const color = typeColors[recipe.type];

  const toggleCooked = () => {
    if (cooked) {
      removeFromHistory(recipe.id, dayKey());
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      addToHistory(recipe.id);
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <StatusBar style={color.statusBar} />
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: color.background },
          headerTintColor: color.text,
        }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.hero, { backgroundColor: color.background }]}>
          <Text accessibilityRole="header" style={[text.title, { color: color.text }]}>
            {recipe.title.az}
          </Text>
          <Text style={[styles.summary, { color: color.text }]}>
            {[typeLabels[recipe.type], cuisineLabel(recipe)].filter(Boolean).join(' · ')}
          </Text>
          <Text style={[styles.summary, { color: color.text }]}>{summary(recipe)}</Text>
        </View>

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
            <View style={[styles.number, { backgroundColor: color.soft }]}>
              <Text style={[styles.numberText, { color: color.strong }]}>{index + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <Button
          secondary={cooked}
          label={cooked ? 'Bu gün bişirilib ✓' : 'Bişirdim'}
          color={color}
          onPress={toggleCooked}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: space.m, paddingBottom: space.m },
  hero: {
    marginHorizontal: -space.m,
    // Keeps the color behind the title when the page is pulled down.
    marginTop: -600,
    paddingTop: 600 + space.s,
    paddingHorizontal: 20,
    paddingBottom: space.l,
    borderBottomLeftRadius: radius.l,
    borderBottomRightRadius: radius.l,
  },
  summary: { ...text.small, fontWeight: '500', marginTop: space.xs },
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
  step: { flexDirection: 'row', gap: 14, paddingVertical: 10 },
  number: {
    minWidth: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  numberText: { ...text.small, fontWeight: '700' },
  stepText: { ...text.body, flex: 1, marginTop: 3 },
  footer: { padding: space.m, paddingBottom: space.s },
  notFound: { ...text.body, padding: space.l, textAlign: 'center' },
});

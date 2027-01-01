import * as Haptics from 'expo-haptics';
import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AddToListButton } from '@/components/AddToListButton';
import { Button } from '@/components/Button';
import { IconButton } from '@/components/IconButton';
import { dayKey } from '@/dates';
import { useStrings } from '@/settings';
import { useStore } from '@/store';
import { radius, space, themed, useTheme } from '@/theme';

export default function RecipeScreen() {
  const styles = useStyles();
  const { text, typeColors } = useTheme();
  const { t, local } = useStrings();
  const { id } = useLocalSearchParams<{ id: string }>();
  const store = useStore();
  const { getRecipe, isCookedToday, addToHistory, removeFromHistory } = store;
  const recipe = getRecipe(Number(id));

  if (!recipe) return <Text style={styles.notFound}>{t.recipeNotFound}</Text>;

  const cooked = isCookedToday(recipe.id);
  const isFavorite = store.favorites.includes(recipe.id);
  const isHidden = store.hidden.includes(recipe.id);
  const color = typeColors[recipe.type];

  const toggleCooked = () => {
    if (cooked) {
      removeFromHistory(recipe.id, dayKey());
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      addToHistory(recipe);
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <StatusBar style={color.statusBar} />
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: color.background },
          headerTintColor: color.text,
          headerRight: () => (
            <IconButton
              icon={isFavorite ? 'heart' : 'heart-outline'}
              label={isFavorite ? t.removeFavorite : t.addFavorite}
              color={color.text}
              onPress={() => {
                Haptics.selectionAsync();
                store.toggleFavorite(recipe.id);
              }}
            />
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.hero, { backgroundColor: color.background }]}>
          <Text accessibilityRole="header" style={[text.title, { color: color.text }]}>
            {local(recipe.title)}
          </Text>
          <Text style={[styles.summary, { color: color.text }]}>
            {[t.types[recipe.type], t.cuisines[recipe.cuisine ?? '']].filter(Boolean).join(' · ')}
          </Text>
          <Text style={[styles.summary, { color: color.text }]}>
            {t.summary(recipe.minutes, recipe.servings)}
          </Text>
        </View>

        <Text accessibilityRole="header" style={styles.heading}>
          {t.ingredients}
        </Text>
        {recipe.ingredients.map(({ name, amount }, index) => (
          <View key={index} style={styles.ingredient}>
            <Text style={styles.name}>{local(name)}</Text>
            <Text style={styles.amount}>{local(amount)}</Text>
          </View>
        ))}
        <View style={styles.action}>
          <AddToListButton secondary recipes={[recipe]} label={t.addIngredients} />
        </View>

        <Text accessibilityRole="header" style={styles.heading}>
          {t.steps}
        </Text>
        {local(recipe.steps).map((step, index) => (
          <View key={index} style={styles.step}>
            <View style={[styles.number, { backgroundColor: color.soft }]}>
              <Text style={[styles.numberText, { color: color.strong }]}>{index + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
        <View style={styles.action}>
          <Button
            secondary
            label={isHidden ? t.unhide : t.hide}
            onPress={() => store.toggleHidden(recipe.id)}
          />
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Button
          secondary={cooked}
          label={cooked ? `${t.cookedToday} ✓` : t.cooked}
          color={color}
          onPress={toggleCooked}
        />
      </View>
    </SafeAreaView>
  );
}

const useStyles = themed(({ colors, text }) =>
  StyleSheet.create({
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
    action: { marginTop: space.m },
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
  }),
);

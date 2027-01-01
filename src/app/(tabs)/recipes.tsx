import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useDeferredValue, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/Chip';
import { RecipeRow } from '@/components/RecipeRow';
import { SearchInput } from '@/components/SearchInput';
import { Touchable } from '@/components/Touchable';
import { matchPantry, type RecipeType, searchRecipes, summary } from '@/recipes';
import { useStore } from '@/store';
import { radius, space, text, typeColors } from '@/theme';
import { useTabPadding } from '@/useTabPadding';

const filters: { label: string; type?: RecipeType }[] = [
  { label: 'Hamısı' },
  { label: 'Əsas', type: 'main' },
  { label: 'Şorba', type: 'soup' },
  { label: 'Salat', type: 'salad' },
];

export default function RecipesScreen() {
  const padding = useTabPadding();
  const { catalog, pantry } = useStore();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<RecipeType>();

  // Chips and the search box respond at once; the slower list catches up after them.
  const shownQuery = useDeferredValue(query);
  const shownType = useDeferredValue(type);

  const rows = useMemo(() => {
    const found = searchRecipes(catalog.recipes, shownQuery, shownType);
    if (pantry.length === 0) {
      return found.map((recipe) => ({ recipe, detail: summary(recipe) }));
    }
    return matchPantry(found, pantry, catalog.ingredients).map(({ recipe, missing }) => ({
      recipe,
      detail: missing.length === 0 ? 'Hamısı var' : `Çatmır: ${missing.join(', ')}`,
    }));
  }, [catalog, shownQuery, shownType, pantry]);

  return (
    <FlatList
      data={rows}
      keyExtractor={({ recipe }) => String(recipe.id)}
      renderItem={({ item }) => <RecipeRow recipe={item.recipe} detail={item.detail} />}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[styles.content, padding]}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View style={styles.header}>
          <Text accessibilityRole="header" style={text.title}>
            Reseptlər
          </Text>
          <SearchInput value={query} onChangeText={setQuery} placeholder="Resept axtar" />
          <View style={styles.filters}>
            {filters.map((filter) => (
              <Chip
                key={filter.label}
                label={filter.label}
                selected={type === filter.type}
                onPress={() => setType(filter.type)}
              />
            ))}
          </View>
          <Touchable
            onPress={() => router.push('/pantry')}
            pressedScale={0.98}
            style={styles.pantry}>
            <Ionicons name="basket" size={26} color={typeColors.salad.strong} />
            <View style={styles.pantryTexts}>
              <Text style={styles.pantryTitle}>Evdə nə var?</Text>
              <Text style={styles.pantryDetail}>
                {pantry.length > 0
                  ? `${pantry.length} ərzaq seçilib`
                  : 'Ərzaqları seç, uyğun reseptləri gör'}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={typeColors.salad.strong} />
          </Touchable>
        </View>
      }
      ListEmptyComponent={<Text style={styles.empty}>Uyğun resept tapılmadı.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.m, paddingBottom: space.l },
  header: { gap: space.m, marginBottom: space.s },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s },
  pantry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: space.m,
    borderRadius: radius.l,
    backgroundColor: typeColors.salad.soft,
  },
  pantryTexts: { flex: 1 },
  pantryTitle: { ...text.body, fontWeight: '600', color: typeColors.salad.strong },
  pantryDetail: { ...text.small, color: typeColors.salad.strong },
  empty: { ...text.small, paddingVertical: space.l, textAlign: 'center' },
});

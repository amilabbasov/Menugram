import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { RecipeRow } from '@/components/RecipeRow';
import { SearchInput } from '@/components/SearchInput';
import { matchPantry, type RecipeType, searchRecipes, summary } from '@/recipes';
import { useStore } from '@/store';
import { space, text } from '@/theme';

const filters: { label: string; type?: RecipeType }[] = [
  { label: 'Hamısı' },
  { label: 'Əsas', type: 'main' },
  { label: 'Şorba', type: 'soup' },
  { label: 'Salat', type: 'salad' },
];

export default function RecipesScreen() {
  const { catalog, pantry } = useStore();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<RecipeType>();

  const rows = useMemo(() => {
    const found = searchRecipes(catalog.recipes, query, type);
    if (pantry.length === 0) {
      return found.map((recipe) => ({ recipe, detail: summary(recipe) }));
    }
    return matchPantry(found, pantry, catalog.ingredients).map(({ recipe, missing }) => ({
      recipe,
      detail: missing.length === 0 ? 'Hamısı var' : `Çatmır: ${missing.join(', ')}`,
    }));
  }, [catalog, query, type, pantry]);

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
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
        <Button
          secondary
          label={pantry.length > 0 ? `Evdə nə var? (${pantry.length})` : 'Evdə nə var?'}
          onPress={() => router.push('/pantry')}
        />
      </View>
      <FlatList
        data={rows}
        keyExtractor={({ recipe }) => String(recipe.id)}
        renderItem={({ item }) => <RecipeRow recipe={item.recipe} detail={item.detail} />}
        contentContainerStyle={styles.list}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.empty}>Uyğun resept tapılmadı.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { padding: space.m, paddingTop: space.l, paddingBottom: space.s, gap: space.m },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s },
  list: { paddingHorizontal: space.m, paddingBottom: space.l },
  empty: { ...text.small, paddingVertical: space.l, textAlign: 'center' },
});

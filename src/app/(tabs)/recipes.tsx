import { router } from 'expo-router';
import { useDeferredValue, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { RecipeRow } from '@/components/RecipeRow';
import { SearchInput } from '@/components/SearchInput';
import { Touchable } from '@/components/Touchable';
import {
  fitsTime,
  matchPantry,
  type RecipeType,
  recipeTypes,
  searchRecipes,
  timeLimits,
} from '@/recipes';
import { useStrings } from '@/settings';
import { useStore } from '@/store';
import { radius, space, themed, useTheme } from '@/theme';
import { useTabPadding } from '@/useTabPadding';

const filters = [undefined, ...recipeTypes];

export default function RecipesScreen() {
  const styles = useStyles();
  const { text, typeColors } = useTheme();
  const { t, local } = useStrings();
  const padding = useTabPadding();
  const { catalog, pantry, favorites } = useStore();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<RecipeType>();
  const [maxMinutes, setMaxMinutes] = useState<number>();
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Chips and the search box respond at once; the slower list catches up after them.
  const shownQuery = useDeferredValue(query);
  const shownType = useDeferredValue(type);
  const shownMinutes = useDeferredValue(maxMinutes);
  const shownFavorites = useDeferredValue(onlyFavorites ? favorites : undefined);

  const rows = useMemo(() => {
    const found = searchRecipes(catalog.recipes, shownQuery, shownType).filter(
      (recipe) =>
        fitsTime(recipe, shownMinutes) && (shownFavorites?.includes(recipe.id) ?? true),
    );
    if (pantry.length === 0) {
      return found.map((recipe) => ({
        recipe,
        detail: t.summary(recipe.minutes, recipe.servings),
      }));
    }
    return matchPantry(found, pantry, catalog.ingredients).map(({ recipe, missing }) => ({
      recipe,
      detail: missing.length === 0 ? t.haveAll : `${t.missing}: ${missing.map(local).join(', ')}`,
    }));
  }, [catalog, shownQuery, shownType, shownMinutes, shownFavorites, pantry, t, local]);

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
            {t.recipes}
          </Text>
          <SearchInput value={query} onChangeText={setQuery} placeholder={t.searchRecipes} />
          <View style={styles.filters}>
            {filters.map((filter) => (
              <Chip
                key={filter ?? 'all'}
                label={t.filters[filter ?? 'all']}
                selected={type === filter}
                onPress={() => setType(filter)}
              />
            ))}
          </View>
          <View style={[styles.filters, styles.moreFilters]}>
            <Chip
              label={t.favorites}
              selected={onlyFavorites}
              onPress={() => setOnlyFavorites(!onlyFavorites)}
            />
            {timeLimits.map((limit) => (
              <Chip
                key={limit}
                label={t.upTo(limit)}
                selected={maxMinutes === limit}
                onPress={() => setMaxMinutes(maxMinutes === limit ? undefined : limit)}
              />
            ))}
          </View>
          <Touchable
            onPress={() => router.push('/pantry')}
            pressedScale={0.98}
            style={styles.pantry}>
            <Icon name="basket" size={26} color={typeColors.salad.strong} />
            <View style={styles.pantryTexts}>
              <Text style={styles.pantryTitle}>{t.pantry}</Text>
              <Text style={styles.pantryDetail}>
                {pantry.length > 0 ? t.pantryCount(pantry.length) : t.pantryHint}
              </Text>
            </View>
            <Icon name="chevron-forward" size={20} color={typeColors.salad.strong} />
          </Touchable>
        </View>
      }
      ListEmptyComponent={<Text style={styles.empty}>{t.noRecipes}</Text>}
    />
  );
}

const useStyles = themed(({ text, typeColors }) =>
  StyleSheet.create({
    content: { paddingHorizontal: space.m, paddingBottom: space.l },
    header: { gap: space.m, marginBottom: space.s },
    filters: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s },
    moreFilters: { marginTop: -space.s },
    pantry: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      padding: space.m,
      borderRadius: radius.l,
      backgroundColor: typeColors.salad.surface,
    },
    pantryTexts: { flex: 1 },
    pantryTitle: { ...text.body, fontWeight: '600', color: typeColors.salad.strong },
    pantryDetail: { ...text.small, color: typeColors.salad.strong },
    empty: { ...text.small, paddingVertical: space.l, textAlign: 'center' },
  }),
);

import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AddToListButton } from '@/components/AddToListButton';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { DishCard } from '@/components/DishCard';
import { IconButton } from '@/components/IconButton';
import { recipeTypes, suggestions, timeLimits } from '@/recipes';
import { useStrings } from '@/settings';
import { useStore } from '@/store';
import { space, themed } from '@/theme';
import { useTabPadding } from '@/useTabPadding';

export default function TodayScreen() {
  const styles = useStyles();
  const { t } = useStrings();
  const padding = useTabPadding();
  const store = useStore();
  const { catalog, menu, getRecipe, changeDish, changeMenu, maxMinutes, setMaxMinutes } = store;
  const dishes = recipeTypes.flatMap((type) => getRecipe(menu[type]) ?? []);

  return (
    <ScrollView contentContainerStyle={[styles.content, padding]}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.title}>
          {t.whatToCook}
        </Text>
        <IconButton
          icon="settings-outline"
          label={t.settings}
          onPress={() => router.push('/settings')}
        />
      </View>
      <View style={styles.times}>
        {[undefined, ...timeLimits].map((limit) => (
          <Chip
            key={limit ?? 'any'}
            label={limit ? t.upTo(limit) : t.anyTime}
            selected={maxMinutes === limit}
            onPress={() => setMaxMinutes(limit)}
          />
        ))}
      </View>
      {dishes.map((recipe) => {
        const { type } = recipe;
        const hasOthers = suggestions(catalog.recipes, type, store).some((r) => r !== recipe);
        return (
          <DishCard
            key={type}
            recipe={recipe}
            onChange={
              hasOthers
                ? () => {
                    Haptics.selectionAsync();
                    changeDish(type);
                  }
                : undefined
            }
          />
        );
      })}
      <View style={styles.buttons}>
        <View style={styles.button}>
          <Button
            secondary
            label={t.changeAll}
            onPress={() => {
              Haptics.selectionAsync();
              changeMenu();
            }}
          />
        </View>
        <View style={styles.button}>
          <AddToListButton recipes={dishes} label={t.addToList} />
        </View>
      </View>
    </ScrollView>
  );
}

const useStyles = themed(({ text }) =>
  StyleSheet.create({
    content: { flexGrow: 1, paddingHorizontal: space.m, paddingBottom: space.l, gap: 12 },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      // Lines the icon up with the edge of the cards.
      marginRight: -14,
    },
    times: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s, marginBottom: space.xs },
    buttons: { flexDirection: 'row', gap: space.s },
    button: { flex: 1 },
    title: { ...text.title, flex: 1 },
  }),
);

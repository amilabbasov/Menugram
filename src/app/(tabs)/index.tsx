import * as Haptics from 'expo-haptics';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { DishCard } from '@/components/DishCard';
import { recipeTypes } from '@/recipes';
import { useStore } from '@/store';
import { space, text } from '@/theme';
import { useTabPadding } from '@/useTabPadding';

export default function TodayScreen() {
  const padding = useTabPadding();
  const { menu, getRecipe, changeDish, changeMenu } = useStore();

  return (
    <ScrollView contentContainerStyle={[styles.content, padding]}>
      <Text accessibilityRole="header" style={styles.title}>
        Bu gün nə bişirək?
      </Text>
      {recipeTypes.map((type) => {
        const recipe = getRecipe(menu[type]);
        if (!recipe) return null;
        return (
          <DishCard
            key={type}
            recipe={recipe}
            onChange={() => {
              Haptics.selectionAsync();
              changeDish(type);
            }}
          />
        );
      })}
      <Button
        secondary
        label="Hamısını dəyiş"
        onPress={() => {
          Haptics.selectionAsync();
          changeMenu();
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.m, paddingBottom: space.l, gap: 12 },
  title: { ...text.title, marginBottom: space.s },
});

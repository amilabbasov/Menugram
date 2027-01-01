import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { DishCard } from '@/components/DishCard';
import { IconButton } from '@/components/IconButton';
import { recipeTypes } from '@/recipes';
import { useStrings } from '@/settings';
import { useStore } from '@/store';
import { space, themed } from '@/theme';
import { useTabPadding } from '@/useTabPadding';

export default function TodayScreen() {
  const styles = useStyles();
  const { t } = useStrings();
  const padding = useTabPadding();
  const { menu, getRecipe, changeDish, changeMenu } = useStore();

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
        label={t.changeAll}
        onPress={() => {
          Haptics.selectionAsync();
          changeMenu();
        }}
      />
    </ScrollView>
  );
}

const useStyles = themed(({ text }) =>
  StyleSheet.create({
    content: { paddingHorizontal: space.m, paddingBottom: space.l, gap: 12 },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: space.s,
      // Lines the icon up with the edge of the cards.
      marginRight: -14,
    },
    title: { ...text.title, flex: 1 },
  }),
);

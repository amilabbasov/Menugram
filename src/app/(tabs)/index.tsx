import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { IconButton } from '@/components/IconButton';
import { recipeTypes, summary, typeLabels } from '@/recipes';
import { useStore } from '@/store';
import { colors, radius, space, text } from '@/theme';

export default function TodayScreen() {
  const { menu, getRecipe, changeDish, changeMenu } = useStore();

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          Bu gün nə bişirək?
        </Text>
        {recipeTypes.map((type) => {
          const recipe = getRecipe(menu[type]);
          if (!recipe) return null;
          return (
            <View key={type} style={styles.card}>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push(`/recipe/${recipe.id}`)}
                style={({ pressed }) => [styles.dish, pressed && styles.pressed]}>
                <Text style={text.small}>{typeLabels[type]}</Text>
                <Text style={text.heading}>{recipe.title.az}</Text>
                <Text style={text.small}>{summary(recipe)}</Text>
              </Pressable>
              <IconButton
                icon="refresh"
                label={`Dəyiş: ${typeLabels[type]}`}
                onPress={() => changeDish(type)}
              />
            </View>
          );
        })}
        <Button label="Hamısını dəyiş" onPress={changeMenu} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: space.m, gap: space.m },
  title: { ...text.title, marginVertical: space.s },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: space.s,
    borderRadius: radius,
    backgroundColor: colors.fill,
  },
  dish: { flex: 1, padding: space.m, gap: space.xs },
  pressed: { opacity: 0.5 },
});

import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { SearchInput } from '@/components/SearchInput';
import { matches, normalize, pantryChoices } from '@/recipes';
import { useStrings } from '@/settings';
import { useStore } from '@/store';
import { space, themed, useTheme } from '@/theme';

export default function PantryScreen() {
  const styles = useStyles();
  const { colors, text } = useTheme();
  const { t, local, language } = useStrings();
  const { catalog, pantry, togglePantry, setPantry } = useStore();
  const [query, setQuery] = useState('');
  // Selected items come first. The order is fixed on open so rows don't jump when tapped.
  const [ordered] = useState(() => {
    const choices = pantryChoices(catalog, language);
    return [
      ...choices.filter(({ id }) => pantry.includes(id)),
      ...choices.filter(({ id }) => !pantry.includes(id)),
    ];
  });
  const visible = ordered.filter(({ name }) => matches(name, normalize(query)));

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <View style={styles.header}>
        <SearchInput value={query} onChangeText={setQuery} placeholder={t.searchIngredients} />
        <Text style={text.small}>{t.pantryStaples}</Text>
      </View>
      <FlatList
        data={visible}
        extraData={pantry}
        keyExtractor={({ id }) => id}
        contentContainerStyle={styles.list}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.empty}>{t.noIngredients}</Text>}
        renderItem={({ item }) => {
          const checked = pantry.includes(item.id);
          return (
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked }}
              onPress={() => togglePantry(item.id)}
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
              <Text style={styles.name}>{local(item.name)}</Text>
              <Icon
                name={checked ? 'checkmark-circle' : 'ellipse-outline'}
                size={26}
                color={checked ? colors.tint : colors.muted}
              />
            </Pressable>
          );
        }}
      />
      <View style={styles.footer}>
        {pantry.length > 0 && <Button secondary label={t.clear} onPress={() => setPantry([])} />}
        <View style={styles.done}>
          <Button
            label={pantry.length > 0 ? `${t.showRecipes} (${pantry.length})` : t.close}
            onPress={() => router.back()}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const useStyles = themed(({ colors, text }) =>
  StyleSheet.create({
    screen: { flex: 1 },
    header: { padding: space.m, gap: space.s },
    list: { paddingHorizontal: space.m },
    row: {
      minHeight: 52,
      flexDirection: 'row',
      alignItems: 'center',
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
    },
    pressed: { opacity: 0.5 },
    name: { ...text.body, flex: 1 },
    footer: { flexDirection: 'row', gap: space.s, padding: space.m, paddingBottom: space.s },
    done: { flex: 1 },
    empty: { ...text.small, paddingVertical: space.l, textAlign: 'center' },
  }),
);

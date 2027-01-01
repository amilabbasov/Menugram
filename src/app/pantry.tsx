import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { SearchInput } from '@/components/SearchInput';
import { normalize, pantryChoices } from '@/recipes';
import { useStore } from '@/store';
import { colors, space, text } from '@/theme';

export default function PantryScreen() {
  const { catalog, pantry, togglePantry, clearPantry } = useStore();
  const [query, setQuery] = useState('');
  // Selected items come first. The order is fixed on open so rows don't jump when tapped.
  const [ordered] = useState(() => {
    const choices = pantryChoices(catalog);
    return [
      ...choices.filter(({ id }) => pantry.includes(id)),
      ...choices.filter(({ id }) => !pantry.includes(id)),
    ];
  });
  const visible = ordered.filter(({ name }) => normalize(name.az).includes(normalize(query)));

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <View style={styles.header}>
        <SearchInput value={query} onChangeText={setQuery} placeholder="Ərzaq axtar" />
        <Text style={text.small}>Duz, istiot və su onsuz da var sayılır.</Text>
      </View>
      <FlatList
        data={visible}
        extraData={pantry}
        keyExtractor={({ id }) => id}
        contentContainerStyle={styles.list}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.empty}>Belə ərzaq tapılmadı.</Text>}
        renderItem={({ item }) => {
          const checked = pantry.includes(item.id);
          return (
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked }}
              onPress={() => togglePantry(item.id)}
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
              <Text style={styles.name}>{item.name.az}</Text>
              <Ionicons
                name={checked ? 'checkmark-circle' : 'ellipse-outline'}
                size={26}
                color={checked ? colors.accent : colors.muted}
              />
            </Pressable>
          );
        }}
      />
      <View style={styles.footer}>
        {pantry.length > 0 && <Button secondary label="Təmizlə" onPress={clearPantry} />}
        <View style={styles.done}>
          <Button
            label={pantry.length > 0 ? `Reseptləri göstər (${pantry.length})` : 'Bağla'}
            onPress={() => router.back()}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
});

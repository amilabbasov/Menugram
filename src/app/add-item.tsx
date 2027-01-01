import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmountEditor } from '@/components/AmountEditor';
import { Button } from '@/components/Button';
import { SearchInput } from '@/components/SearchInput';
import { ShoppingRow } from '@/components/ShoppingRow';
import { matches, normalize, sortByName } from '@/recipes';
import { useStrings } from '@/settings';
import { amountText, editableAmount, isCustom, newItem, type ShoppingItem } from '@/shopping';
import { useStore } from '@/store';
import { space, themed } from '@/theme';

export default function AddItemScreen() {
  const styles = useStyles();
  const { t, local, language } = useStrings();
  const { catalog, shopping, addToShopping, setShoppingAmount, removeFromShopping } = useStore();
  const [query, setQuery] = useState('');
  const [openKey, setOpenKey] = useState<string>();

  const choices = useMemo(
    () => sortByName(catalog.ingredients, language).map(newItem),
    [catalog, language],
  );
  const needle = normalize(query);
  const visible = [...shopping.filter(isCustom), ...choices].filter(
    ({ name }) => !needle || matches(name, needle),
  );
  const isKnown = visible.some(({ name }) => Object.values(name).some((n) => normalize(n) === needle));

  const add = (item: ShoppingItem) => {
    addToShopping(item);
    setOpenKey(item.key);
  };
  const addTyped = () => {
    add(newItem(query.trim()));
    setQuery('');
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <View style={styles.header}>
        <SearchInput autoFocus value={query} onChangeText={setQuery} placeholder={t.searchIngredients} />
      </View>
      <FlatList
        data={visible}
        extraData={[shopping, openKey]}
        keyExtractor={({ key }) => key}
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={styles.list}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        // Last, so that it isn't chosen by accident while typing a known name.
        ListFooterComponent={
          needle && !isKnown ? (
            <ShoppingRow
              name={`“${query.trim()}”`}
              detail={t.addTyped}
              icon="add"
              checked={false}
              onPress={addTyped}
            />
          ) : undefined
        }
        renderItem={({ item: choice }) => {
          const item = shopping.find(({ key, bought }) => key === choice.key && !bought);
          // The same ingredient under another name, such as "ripe tomatoes" from a recipe.
          const id = choice.key.split(':')[0];
          const similar = shopping.filter(
            (other) =>
              !other.bought &&
              !isCustom(other) &&
              other.key !== choice.key &&
              other.key.split(':')[0].split('|').includes(id),
          );
          const isOpen = openKey === choice.key;
          return (
            <ShoppingRow
              name={local(choice.name)}
              detail={
                similar.length > 0
                  ? `${t.onList}: ${similar.map((other) => local(other.name)).join(', ')}`
                  : undefined
              }
              icon={item ? 'checkmark-circle' : 'add'}
              checked={Boolean(item)}
              onPress={() => (item ? setOpenKey(isOpen ? undefined : choice.key) : add(choice))}
              item={
                item && {
                  amount: amountText(item, language, local),
                  onAmountPress: () => setOpenKey(isOpen ? undefined : choice.key),
                  onRemove: () => removeFromShopping([item.key]),
                }
              }>
              {item && isOpen && (
                <AmountEditor
                  value={editableAmount(item)}
                  onChange={(amount) => setShoppingAmount(item.key, amount)}
                />
              )}
            </ShoppingRow>
          );
        }}
      />
      <View style={styles.footer}>
        <Button label={t.done} onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}

const useStyles = themed(() =>
  StyleSheet.create({
    screen: { flex: 1 },
    header: { padding: space.m, paddingBottom: space.s },
    list: { paddingHorizontal: space.m, paddingBottom: space.m },
    footer: { padding: space.m, paddingBottom: space.s },
  }),
);

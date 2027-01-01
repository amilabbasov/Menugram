import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Share, StyleSheet, Text, View } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';

import { AmountEditor } from '@/components/AmountEditor';
import { Icon } from '@/components/Icon';
import { IconButton } from '@/components/IconButton';
import { ShoppingRow } from '@/components/ShoppingRow';
import { Touchable } from '@/components/Touchable';
import { useUndo } from '@/components/useUndo';
import { useStrings } from '@/settings';
import { amountText, editableAmount, shareText, type ShoppingItem } from '@/shopping';
import { useStore } from '@/store';
import { radius, space, themed, useTheme } from '@/theme';
import { useTabPadding } from '@/useTabPadding';

export default function ShoppingScreen() {
  const styles = useStyles();
  const { colors, text } = useTheme();
  const { t, local, language } = useStrings();
  const padding = useTabPadding();
  const { shopping, toggleBought, setShoppingAmount, removeFromShopping, restoreShopping } =
    useStore();
  const { offerUndo, undoBar } = useUndo();
  const [openKey, setOpenKey] = useState<string>();

  const left = shopping.filter((item) => !item.bought);
  const bought = shopping.filter((item) => item.bought);

  const remove = (items: ShoppingItem[]) => {
    removeFromShopping(items.map(({ key }) => key));
    offerUndo(
      items.length === 1 ? `${t.removed}: ${local(items[0].name)}` : `${t.removed}: ${items.length}`,
      () => restoreShopping(shopping),
    );
  };

  const clear = () => {
    if (left.length === 0 || bought.length === 0) return remove(shopping);
    Alert.alert(t.clearList, undefined, [
      { text: t.cancel, style: 'cancel' },
      { text: `${t.onlyBought} (${bought.length})`, onPress: () => remove(bought) },
      { text: `${t.everything} (${shopping.length})`, style: 'destructive', onPress: () => remove(shopping) },
    ]);
  };

  return (
    <View style={styles.screen}>
      <Animated.FlatList
        data={[...left, ...bought]}
        extraData={[openKey, language, colors]}
        keyExtractor={({ key }) => key}
        itemLayoutAnimation={LinearTransition.duration(200)}
        contentInsetAdjustmentBehavior="automatic"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={[styles.content, padding]}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Text accessibilityRole="header" style={[text.title, styles.title]}>
                {t.shopping}
              </Text>
              {left.length > 0 && (
                <IconButton
                  icon="share-outline"
                  label={t.share}
                  onPress={() =>
                    Share.share({ message: shareText(shopping, t.shopping, language, local) })
                  }
                />
              )}
              {shopping.length > 0 && (
                <IconButton icon="trash-outline" label={t.clearList} onPress={clear} />
              )}
            </View>
            <Touchable
              onPress={() => router.push('/add-item')}
              pressedScale={0.98}
              style={styles.add}>
              <Icon name="add" size={22} color={colors.muted} />
              <Text style={styles.addText}>{t.addItem}</Text>
            </Touchable>
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>{t.shoppingEmpty}</Text>}
        renderItem={({ item }) => (
          <ShoppingRow
            name={local(item.name)}
            icon={item.bought ? 'checkmark-circle' : 'ellipse-outline'}
            checked={item.bought}
            crossedOut={item.bought}
            onPress={() => toggleBought(item.key)}
            item={{
              amount: amountText(item, language, local),
              onAmountPress: () => setOpenKey(openKey === item.key ? undefined : item.key),
              onRemove: () => remove([item]),
            }}>
            {openKey === item.key && (
              <AmountEditor
                value={editableAmount(item)}
                onChange={(amount) => setShoppingAmount(item.key, amount)}
              />
            )}
          </ShoppingRow>
        )}
      />
      {undoBar}
    </View>
  );
}

const useStyles = themed(({ colors, text }) =>
  StyleSheet.create({
    screen: { flex: 1 },
    // Room for the undo bar below the last row.
    content: { paddingHorizontal: space.m, paddingBottom: 96 },
    header: { gap: space.m, marginBottom: space.s },
    titleRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', marginRight: -14 },
    title: { flex: 1 },
    add: {
      minHeight: 50,
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.s,
      paddingHorizontal: space.m,
      borderRadius: radius.full,
      backgroundColor: colors.fill,
    },
    addText: { ...text.body, color: colors.muted },
    empty: { ...text.body, color: colors.muted, marginTop: space.s },
  }),
);

import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';

import type { Recipe } from '@/recipes';
import { useStrings } from '@/settings';
import { notOnList } from '@/shopping';
import { useStore } from '@/store';

import { Button } from './Button';

type Props = { recipes: Recipe[]; label: string; secondary?: boolean };

/** Puts missing ingredients on the shopping list, then leads to it. */
export function AddToListButton({ recipes, label, secondary }: Props) {
  const { t } = useStrings();
  const { shopping, pantry, catalog, addToShopping } = useStore();

  if (notOnList(shopping, recipes, pantry, catalog).length > 0) {
    return (
      <Button
        secondary={secondary}
        label={label}
        onPress={() => {
          Haptics.selectionAsync();
          addToShopping(recipes);
        }}
      />
    );
  }
  const nothingNeeded = notOnList([], recipes, pantry, catalog).length === 0;
  return (
    <Button
      secondary
      label={`${nothingNeeded ? t.haveAll : t.onList} ✓`}
      onPress={() => router.navigate('/shopping')}
    />
  );
}

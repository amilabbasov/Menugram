import bundled from '../data/catalog.json';
import { parseAmount, quantityText } from '../quantity';
import type { Catalog, Recipe } from '../recipes';
import {
  addItem,
  addRecipes,
  amountText,
  newItem,
  notOnList,
  restoreItems,
  setAmount,
  shareText,
} from '../shopping';

const catalog: Catalog = {
  recipes: [],
  ingredients: ['rice', 'onion', 'yogurt', 'salt'].map((id) => ({
    id,
    name: { az: id },
    staple: id === 'salt',
  })),
};

const recipe = (id: number, amounts: Record<string, string>): Recipe => ({
  id,
  type: 'main',
  cuisine: null,
  minutes: 10,
  servings: '2',
  title: { az: `Resept ${id}` },
  ingredients: Object.entries(amounts).map(([name, amount]) => ({
    any: [name],
    name: { az: name },
    amount: { az: amount },
  })),
  steps: { az: ['Bişirilir.'] },
});

const plov = recipe(1, { rice: '500 q', onion: '2 ədəd', salt: '1 ç.q.' });
const soup = recipe(2, { onion: '1 ədəd', yogurt: '1 l' });
const local = (value: { az: string }) => value.az;

test('adds only what is missing, and one line per ingredient', () => {
  const items = addRecipes([], [plov, soup], ['yogurt'], catalog);
  expect(items.map((item) => [item.name.az, amountText(item, 'az', local)])).toEqual([
    ['rice', '500 q'],
    ['onion', '3 ədəd'],
  ]);
  expect(notOnList(items, [plov, soup], ['yogurt'], catalog)).toEqual([]);
  expect(addRecipes(items, [plov, soup], ['yogurt'], catalog)).toEqual(items);
});

test('a bought item is needed again for another recipe', () => {
  const bought = addRecipes([], [plov], [], catalog).map((item) => ({ ...item, bought: true }));
  const items = addRecipes(bought, [soup], [], catalog);
  const onion = items.find((item) => item.name.az === 'onion')!;
  expect([onion.bought, amountText(onion, 'az', local)]).toEqual([false, '1 ədəd']);
  expect(items.find((item) => item.name.az === 'rice')!.bought).toBe(true);
});

test('own items are added once, and only what is left is shared', () => {
  const items = addItem(addItem([], newItem('Çörək')), newItem('çörək'));
  expect(items).toHaveLength(1);
  const list = [...items, ...addRecipes([], [soup], [], catalog)];
  list[1] = { ...list[1], bought: true };
  expect(shareText(list, 'Siyahı', 'az', local)).toBe('Siyahı\n• Çörək\n• yogurt: 1 l');
});

test('an amount set by the user replaces the recipes, and later recipes add to it', () => {
  const onion = 'onion:onion';
  const items = setAmount(addRecipes([], [plov], [], catalog), onion, { value: 5, unit: 'piece' });
  const text = (list: typeof items) =>
    amountText(list.find((item) => item.key === onion)!, 'az', local);
  expect(text(items)).toBe('5 ədəd');
  expect(notOnList(items, [plov], [], catalog)).toEqual([]);
  expect(text(addRecipes(items, [soup], [], catalog))).toBe('6 ədəd');
});

test('removed items come back in place, with later changes kept', () => {
  const before = ['a', 'b', 'c'].map(newItem);
  const now = [newItem('d'), { ...before[2], bought: true }];
  expect(restoreItems(now, before).map((i) => [i.name.az, i.bought])).toEqual([
    ['d', false], ['a', false], ['b', false], ['c', true],
  ]);
});

test('recipe amounts are read and written the same in Azerbaijani', () => {
  const words = new Set<string>();
  for (const { amount } of bundled.recipes.flatMap((r) => r.ingredients)) {
    const quantity = parseAmount(amount);
    if (!quantity) words.add(amount.az);
    else {
      const plain = amount.az.replace('1/2', '½').replace('1/4', '¼').replace('3/4', '¾');
      if (!/,5 (ədəd|dəstə|x|ç)/.test(plain)) expect(quantityText(quantity, 'az')).toBe(plain);
    }
  }
  expect(words.size).toBeLessThanOrEqual(5);
});

test('quantities are written in each language', () => {
  expect(quantityText({ value: 1500, unit: 'g' }, 'ru')).toBe('1,5 кг');
  expect(quantityText({ value: 2, unit: 'bunch' }, 'en')).toBe('2 bunches');
  expect([1, 3, 5, 21, 0.5].map((value) => quantityText({ value, unit: 'bunch' }, 'ru'))).toEqual([
    '1 пучок', '3 пучка', '5 пучков', '21 пучок', '½ пучка',
  ]);
});

import { isCatalog } from '../catalog';
import bundled from '../data/catalog.json';
import {
  type Catalog,
  type Ingredient,
  matchPantry,
  pantryChoices,
  pickRandom,
  type Recipe,
  searchRecipes,
  suggestions,
} from '../recipes';
import { languages } from '../strings';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const catalog = bundled as Catalog;
const { recipes, ingredients } = catalog;

const recipe = (id: number, ...items: string[][]): Recipe => ({
  id,
  type: 'main',
  cuisine: null,
  minutes: 10,
  servings: '2',
  title: { az: `Resept ${id}` },
  ingredients: items.map((any) => ({ any, name: { az: any.join('/') }, amount: { az: '1' } })),
  steps: { az: ['Bişirilir.'] },
});

const pantryItems: Ingredient[] = ['rice', 'onion', 'salt'].map((id) => ({
  id,
  name: { az: id },
  staple: id === 'salt',
}));

test('bundled catalog is complete', () => {
  const ids = new Set(ingredients.map((item) => item.id));
  expect(isCatalog(catalog)).toBe(true);
  expect(ids.size).toBe(ingredients.length);
  expect(new Set(recipes.map((r) => r.id)).size).toBe(recipes.length);
  for (const r of recipes) {
    expect(r.title.az && r.servings && r.minutes > 0).toBeTruthy();
    expect(r.steps.az.length).toBeGreaterThan(0);
    expect(r.ingredients.length).toBeGreaterThan(0);
    for (const item of r.ingredients) {
      expect(item.name.az && item.amount.az).toBeTruthy();
      expect(item.any.length).toBeGreaterThan(0);
      expect(item.any.filter((id) => !ids.has(id))).toEqual([]);
    }
  }
});

test('bundled catalog is translated', () => {
  for (const language of languages) {
    expect(ingredients.filter((item) => !item.name[language])).toEqual([]);
    for (const r of recipes) {
      expect(r.title[language]).toBeTruthy();
      expect(r.steps[language]).toHaveLength(r.steps.az.length);
      expect(r.ingredients.every((i) => i.name[language] && i.amount[language])).toBe(true);
    }
  }
});

test('search works in every language', () => {
  const georgian = recipes.filter((r) => r.cuisine === 'georgian');
  for (const query of ['gürcü', 'georgia', 'ГРУЗИЯ']) {
    expect(searchRecipes(recipes, query)).toEqual(expect.arrayContaining(georgian));
  }
});

test('incomplete downloads are rejected', () => {
  expect(isCatalog(null)).toBe(false);
  expect(isCatalog({ ingredients: [], recipes: [] })).toBe(false);
  expect(isCatalog({ ingredients, recipes: recipes.filter((r) => r.type !== 'soup') })).toBe(false);
});

test('search ignores Azerbaijani letters and case', () => {
  const found = searchRecipes(recipes, 'SORBA');
  expect(found.length).toBeGreaterThan(0);
  expect(found).toEqual(searchRecipes(recipes, 'şorba'));
  expect(searchRecipes(recipes, 'gürcü').some((r) => r.cuisine === 'georgian')).toBe(true);
  expect(searchRecipes(recipes, '', 'salad').every((r) => r.type === 'salad')).toBe(true);
});

test('random pick avoids recent dishes, but still returns one when all are recent', () => {
  const soups = recipes.filter((r) => r.type === 'soup').map((r) => r.id);
  expect(pickRandom(recipes, 'soup', { recent: soups.slice(1) }).id).toBe(soups[0]);
  expect(soups).toContain(pickRandom(recipes, 'soup', { recent: soups }).id);
});

test('suggestions respect the time limit and hidden dishes while any are left', () => {
  const slow = [90, 50, 70, 60].map((minutes, index) => ({
    ...recipe(index + 4, ['rice']),
    minutes,
  }));
  const list = [recipe(1, ['rice']), recipe(3, ['rice']), ...slow];
  const ids = (preferences: Parameters<typeof suggestions>[2]) =>
    suggestions(list, 'main', preferences).map((r) => r.id);
  expect(ids({ maxMinutes: 30 })).toEqual([1, 3]);
  expect(ids({ maxMinutes: 30, hidden: [1] })).toEqual([3]);
  // Nothing is quick enough: the three quickest.
  expect(ids({ maxMinutes: 30, hidden: [1, 3] })).toEqual([5, 7, 6]);
  // With only one other dish left, a recent one is better than the same one again.
  expect(pickRandom(list, 'main', { maxMinutes: 30, current: 1, recent: [3] }).id).toBe(3);
});

test('pantry match lists missing ingredients, fewest first', () => {
  const list = [
    recipe(1, ['rice'], ['onion'], ['potato']),
    recipe(2, ['rice'], ['salt']),
    recipe(3, ['apple']),
  ];
  const found = matchPantry(list, ['rice'], pantryItems);
  expect(found.map((m) => [m.recipe.id, m.missing.map((name) => name.az)])).toEqual([
    [2, []],
    [1, ['onion', 'potato']],
  ]);
});

test('one alternative is enough', () => {
  const list = [recipe(1, ['mayonnaise', 'yogurt'])];
  expect(matchPantry(list, ['yogurt'], pantryItems)[0].missing).toEqual([]);
});

test('pantry choices leave out staples and unused ingredients', () => {
  const choices = pantryChoices({ ingredients: pantryItems, recipes: [recipe(1, ['rice'], ['salt'])] }, 'az');
  expect(choices.map((item) => item.id)).toEqual(['rice']);
});

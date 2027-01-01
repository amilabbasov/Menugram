import { allIngredients, matchPantry, pickRandom, type Recipe, recipes, searchRecipes } from '../recipes';

const recipe = (id: number, ...names: string[]): Recipe => ({
  id,
  title: `Resept ${id}`,
  type: 'main',
  minutes: 10,
  servings: '2 nəfərlik',
  ingredients: names.map((name) => ({ name, amount: '1' })),
  steps: ['Bişirilir.'],
});

test('recipe data is complete', () => {
  const count = (type: string) => recipes.filter((r) => r.type === type).length;
  expect([count('main'), count('soup'), count('salad')]).toEqual([100, 48, 59]);
  expect(new Set(recipes.map((r) => r.id)).size).toBe(207);
  for (const r of recipes) {
    expect(r.title && r.servings && r.minutes > 0).toBeTruthy();
    expect(r.ingredients.length).toBeGreaterThan(0);
    expect(new Set(r.ingredients.map((i) => i.name)).size).toBe(r.ingredients.length);
    expect(r.steps.length).toBeGreaterThan(0);
  }
});

test('search ignores Azerbaijani letters and case', () => {
  const found = searchRecipes('SORBA');
  expect(found.length).toBeGreaterThan(0);
  expect(found).toEqual(searchRecipes('şorba'));
  expect(searchRecipes('', 'salad')).toHaveLength(59);
});

test('random pick avoids ids, but still returns one when all are avoided', () => {
  const soups = recipes.filter((r) => r.type === 'soup').map((r) => r.id);
  expect(pickRandom('soup', soups.slice(1)).id).toBe(soups[0]);
  expect(soups).toContain(pickRandom('soup', soups).id);
});

test('pantry match lists missing ingredients, fewest first', () => {
  const list = [
    recipe(1, 'düyü', 'soğan', 'kartof'),
    recipe(2, 'düyü', 'duz'),
    recipe(3, 'alma'),
  ];
  expect(matchPantry(list, ['düyü']).map((m) => [m.recipe.id, m.missing])).toEqual([
    [2, []],
    [1, ['soğan', 'kartof']],
  ]);
});

test('pantry match understands alternatives, combined items and notes', () => {
  const list = [recipe(1, 'mayonez və ya qatıq', 'keşniş, şüyüd', 'noxud (bişmiş)')];
  expect(matchPantry(list, ['qatıq', 'şüyüd', 'noxud'])[0].missing).toEqual(['keşniş']);
});

test('ingredient choices are single, unique names without staples', () => {
  expect(new Set(allIngredients).size).toBe(allIngredients.length);
  expect(allIngredients.filter((n) => /[(),]| və ya /.test(n))).toEqual([]);
  expect(allIngredients).not.toContain('duz');
});

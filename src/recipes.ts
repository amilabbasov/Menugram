import data from './data/recipes.json';

export type RecipeType = 'main' | 'soup' | 'salad';

export type Recipe = {
  id: number;
  title: string;
  type: RecipeType;
  minutes: number;
  servings: string;
  ingredients: { name: string; amount: string }[];
  steps: string[];
};

export const recipes = data as Recipe[];

export const recipeTypes: RecipeType[] = ['main', 'soup', 'salad'];

export const typeLabels: Record<RecipeType, string> = {
  main: 'Əsas yemək',
  soup: 'Şorba',
  salad: 'Salat',
};

const byId = new Map(recipes.map((recipe) => [recipe.id, recipe]));

export const getRecipe = (id: number) => byId.get(id);

export const summary = (recipe: Recipe) => `${recipe.minutes} dəq · ${recipe.servings}`;

const plainLetters: Record<string, string> = {
  ə: 'e', ı: 'i', ö: 'o', ü: 'u', ğ: 'g', ş: 's', ç: 'c',
};

/** Lowercases and folds Azerbaijani letters, so "sorba" matches "Şorba". */
export const normalize = (value: string) =>
  value
    .trim()
    .replace(/İ/g, 'i')
    .toLowerCase()
    .replace(/[əıöüğşç]/g, (letter) => plainLetters[letter]);

export function searchRecipes(query: string, type?: RecipeType) {
  const needle = normalize(query);
  return recipes.filter(
    (recipe) => (!type || recipe.type === type) && normalize(recipe.title).includes(needle),
  );
}

/** Picks a random recipe, avoiding the given ids unless nothing else is left. */
export function pickRandom(type: RecipeType, avoid: number[] = []) {
  const all = recipes.filter((recipe) => recipe.type === type);
  const fresh = all.filter((recipe) => !avoid.includes(recipe.id));
  const pool = fresh.length > 0 ? fresh : all;
  return pool[Math.floor(Math.random() * pool.length)];
}

// Assumed to be in every kitchen.
const staples = ['duz', 'istiot', 'su'];

/**
 * "a, b" needs both; "a və ya b" needs either one. Notes in brackets are ignored.
 * Returns one list of alternatives per required item.
 */
const parseIngredient = (name: string) =>
  name
    .replace(/\s*\([^)]*\)/g, '')
    .split(', ')
    .map((item) => item.split(' və ya '));

/** Every ingredient the user can choose from, without staples. */
export const allIngredients = [
  ...new Set(
    recipes.flatMap((recipe) =>
      recipe.ingredients.flatMap(({ name }) => parseIngredient(name).flat()),
    ),
  ),
]
  .filter((name) => !staples.includes(name))
  .sort((a, b) => (normalize(a) < normalize(b) ? -1 : 1));

export type PantryMatch = { recipe: Recipe; missing: string[] };

/** Recipes that use at least one pantry item, fewest missing ingredients first. */
export function matchPantry(list: Recipe[], pantry: string[]): PantryMatch[] {
  const owned = new Set(pantry);
  const available = new Set([...pantry, ...staples]);

  return list
    .filter((recipe) =>
      recipe.ingredients.some(({ name }) =>
        parseIngredient(name).flat().some((item) => owned.has(item)),
      ),
    )
    .map((recipe) => ({
      recipe,
      missing: recipe.ingredients.flatMap(({ name }) =>
        parseIngredient(name)
          .filter((options) => !options.some((item) => available.has(item)))
          .map((options) => options.join(' və ya ')),
      ),
    }))
    .sort((a, b) => a.missing.length - b.missing.length);
}

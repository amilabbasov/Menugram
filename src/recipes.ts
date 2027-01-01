import { type Language, strings } from './strings';

export type RecipeType = 'main' | 'soup' | 'salad';

/** Text in every available language. Azerbaijani is always there. */
export type Localized<T = string> = { az: T; en?: T; ru?: T };

export type Ingredient = { id: string; name: Localized; staple: boolean };

export type Recipe = {
  id: number;
  type: RecipeType;
  cuisine: string | null;
  minutes: number;
  servings: string;
  title: Localized;
  /** "any" holds ingredient ids, each of which is enough on its own. */
  ingredients: { any: string[]; name: Localized; amount: Localized }[];
  steps: Localized<string[]>;
};

export type Catalog = { ingredients: Ingredient[]; recipes: Recipe[] };

export const recipeTypes: RecipeType[] = ['main', 'soup', 'salad'];

const plainLetters: Record<string, string> = {
  ə: 'e', ı: 'i', ö: 'o', ü: 'u', ğ: 'g', ş: 's', ç: 'c', ё: 'е',
};

/** Lowercases and folds special letters, so "sorba" matches "Şorba". */
export const normalize = (value: string) =>
  value
    .trim()
    .replace(/İ/g, 'i')
    .toLowerCase()
    .replace(/[əıöüğşçё]/g, (letter) => plainLetters[letter]);

/** Whether any translation contains the already normalized text. */
export const matches = (value: Localized, needle: string) =>
  Object.values(value).some((translation) => normalize(translation).includes(needle));

/** Searches titles, types and cuisines in every language, so "şorba" and "georgia" also work. */
export function searchRecipes(recipes: Recipe[], query: string, type?: RecipeType) {
  const needle = normalize(query);
  return recipes.filter((recipe) => {
    if (type && recipe.type !== type) return false;
    if (!needle || matches(recipe.title, needle)) return true;
    return Object.values(strings).some(({ types, cuisines }) =>
      [types[recipe.type], cuisines[recipe.cuisine ?? ''] ?? ''].some((label) =>
        normalize(label).includes(needle),
      ),
    );
  });
}

/** Time limits to choose from, in minutes. */
export const timeLimits = [30, 60];

export const fitsTime = (recipe: Recipe, maxMinutes?: number) =>
  !maxMinutes || recipe.minutes <= maxMinutes;

type Preferences = { maxMinutes?: number; hidden?: number[]; favorites?: number[] };

/** Applies each rule in turn, skipping those that would leave nothing to choose from. */
const narrow = (recipes: Recipe[], ...rules: ((recipe: Recipe) => boolean)[]) =>
  rules.reduce((left, rule) => {
    const kept = left.filter(rule);
    return kept.length > 0 ? kept : left;
  }, recipes);

/** Recipes that may be suggested: not hidden and quick enough, or else the quickest ones. */
export function suggestions(
  recipes: Recipe[],
  type: RecipeType,
  { maxMinutes, hidden = [] }: Preferences = {},
) {
  const allowed = narrow(
    recipes.filter((recipe) => recipe.type === type),
    (recipe) => !hidden.includes(recipe.id),
  );
  const quick = allowed.filter((recipe) => fitsTime(recipe, maxMinutes));
  return quick.length > 0
    ? quick
    : [...allowed].sort((a, b) => a.minutes - b.minutes).slice(0, 3);
}

/** Picks a random suggestion, if possible neither the current nor a recent one. */
export function pickRandom(
  recipes: Recipe[],
  type: RecipeType,
  preferences: Preferences & { current?: number; recent?: number[] } = {},
) {
  const { current, recent = [], favorites = [] } = preferences;
  const pool = narrow(
    suggestions(recipes, type, preferences),
    (recipe) => recipe.id !== current,
    (recipe) => !recent.includes(recipe.id),
  );
  // Favorites come up three times as often.
  const tickets = pool.flatMap((r) => (favorites.includes(r.id) ? [r, r, r] : [r]));
  return tickets[Math.floor(Math.random() * tickets.length)];
}

export const sortByName = (ingredients: Ingredient[], language: Language) =>
  ingredients
    .map((ingredient) => ({
      ingredient,
      key: normalize(ingredient.name[language] ?? ingredient.name.az),
    }))
    .sort((a, b) => (a.key < b.key ? -1 : 1))
    .map(({ ingredient }) => ingredient);

/** Ingredients for the pantry: used in a recipe and not a staple, by name. */
export function pantryChoices({ ingredients, recipes }: Catalog, language: Language) {
  const used = new Set(recipes.flatMap((r) => r.ingredients.flatMap((item) => item.any)));
  return sortByName(
    ingredients.filter((ingredient) => used.has(ingredient.id) && !ingredient.staple),
    language,
  );
}

/** Recipes that use at least one pantry item, fewest missing ingredients first. */
export function matchPantry(recipes: Recipe[], pantry: string[], ingredients: Ingredient[]) {
  const staples = ingredients.filter((item) => item.staple).map((item) => item.id);
  const available = new Set([...pantry, ...staples]);

  return recipes
    .filter((recipe) =>
      recipe.ingredients.some((item) => item.any.some((id) => pantry.includes(id))),
    )
    .map((recipe) => ({
      recipe,
      missing: recipe.ingredients
        .filter((item) => !item.any.some((id) => available.has(id)))
        .map((item) => item.name),
    }))
    .sort((a, b) => a.missing.length - b.missing.length);
}

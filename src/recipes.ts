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

/** Picks a random recipe, avoiding the given ids unless nothing else is left. */
export function pickRandom(recipes: Recipe[], type: RecipeType, avoid: number[] = []) {
  const all = recipes.filter((recipe) => recipe.type === type);
  const fresh = all.filter((recipe) => !avoid.includes(recipe.id));
  const pool = fresh.length > 0 ? fresh : all;
  return pool[Math.floor(Math.random() * pool.length)];
}

/** Ingredients the user can choose from: used in a recipe and not a staple, by name. */
export function pantryChoices({ ingredients, recipes }: Catalog, language: Language) {
  const used = new Set(recipes.flatMap((r) => r.ingredients.flatMap((item) => item.any)));
  return ingredients
    .filter((ingredient) => used.has(ingredient.id) && !ingredient.staple)
    .map((ingredient) => ({
      ingredient,
      key: normalize(ingredient.name[language] ?? ingredient.name.az),
    }))
    .sort((a, b) => (a.key < b.key ? -1 : 1))
    .map(({ ingredient }) => ingredient);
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

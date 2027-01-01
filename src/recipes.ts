export type RecipeType = 'main' | 'soup' | 'salad';

/** Text in every available language. Azerbaijani is always there. */
type Localized<T = string> = { az: T; en?: T; ru?: T };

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

export const typeLabels: Record<RecipeType, string> = {
  main: 'Əsas yemək',
  soup: 'Şorba',
  salad: 'Salat',
};

const cuisineLabels: Record<string, string> = {
  azerbaijani: 'Azərbaycan',
  georgian: 'Gürcüstan',
  'north-caucasian': 'Şimali Qafqaz',
};

/** Undefined for recipes without a cuisine, or with one this version doesn't know. */
export const cuisineLabel = (recipe: Recipe) => cuisineLabels[recipe.cuisine ?? ''];

export const summary = (recipe: Recipe) =>
  `${recipe.minutes} dəq · ${recipe.servings} nəfərlik`;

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

/** Searches titles, types and cuisines, so "şorba" and "gürcü" also work. */
export function searchRecipes(recipes: Recipe[], query: string, type?: RecipeType) {
  const needle = normalize(query);
  return recipes.filter((recipe) => {
    if (type && recipe.type !== type) return false;
    if (!needle) return true;
    const searchable = [recipe.title.az, typeLabels[recipe.type], cuisineLabel(recipe) ?? ''];
    return searchable.some((value) => normalize(value).includes(needle));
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
export function pantryChoices({ ingredients, recipes }: Catalog) {
  const used = new Set(recipes.flatMap((r) => r.ingredients.flatMap((item) => item.any)));
  return ingredients
    .filter((ingredient) => used.has(ingredient.id) && !ingredient.staple)
    .sort((a, b) => (normalize(a.name.az) < normalize(b.name.az) ? -1 : 1));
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
        .map((item) => item.name.az),
    }))
    .sort((a, b) => a.missing.length - b.missing.length);
}

import { parseAmount, type Quantity, quantityText, total } from './quantity';
import type { Catalog, Ingredient, Localized, Recipe } from './recipes';
import type { Language } from './strings';

export type ShoppingItem = {
  key: string;
  name: Localized;
  /** The recipes that need the item. Without an amount once the user has set their own. */
  amounts: { recipeId: number; amount?: Localized }[];
  /** Set by the user. */
  own?: Quantity;
  bought: boolean;
};

// The name too, because a whole chicken and a chicken fillet share an id.
const keyOf = (ids: string[], name: Localized) => `${ids.join('|')}:${name.az.toLowerCase()}`;

export const ingredientKey = ({ id, name }: Ingredient) => keyOf([id], name);

/** Items typed in by the user, which are not in the catalog. */
export const isCustom = (item: ShoppingItem) => item.key.startsWith('own:');

/** The ingredients of a recipe that are neither staples nor in the pantry. */
function needed(recipe: Recipe, pantry: string[], { ingredients }: Catalog) {
  const staples = ingredients.filter((item) => item.staple).map((item) => item.id);
  const available = new Set([...pantry, ...staples]);
  return recipe.ingredients
    .filter((item) => !item.any.some((id) => available.has(id)))
    .map(({ any, name, amount }) => ({ key: keyOf(any, name), name, amount }));
}

/** Ingredients of the recipes that still have to be added to the list. */
export const notOnList = (
  items: ShoppingItem[],
  recipes: Recipe[],
  pantry: string[],
  catalog: Catalog,
) =>
  recipes.flatMap((recipe) =>
    needed(recipe, pantry, catalog)
      .filter(
        ({ key }) =>
          !items.some(
            (item) => item.key === key && item.amounts.some((a) => a.recipeId === recipe.id),
          ),
      )
      .map((item) => ({ ...item, recipeId: recipe.id })),
  );

/** Adds what the recipes need. An item needed by several recipes stays one line. */
export function addRecipes(
  items: ShoppingItem[],
  recipes: Recipe[],
  pantry: string[],
  catalog: Catalog,
) {
  const result = [...items];
  for (const { key, name, amount, recipeId } of notOnList(items, recipes, pantry, catalog)) {
    const index = result.findIndex((item) => item.key === key);
    const added = { recipeId, amount };
    // What was already bought was for another recipe, so only the new amount is needed.
    if (index < 0) result.push({ key, name, amounts: [added], bought: false });
    else if (result[index].bought) result[index] = { key, name, amounts: [added], bought: false };
    else result[index] = { ...result[index], amounts: [...result[index].amounts, added] };
  }
  return result;
}

/** A new item chosen or typed in by the user. */
export const newItem = (choice: Ingredient | string): ShoppingItem =>
  typeof choice === 'string'
    ? { key: `own:${choice.toLowerCase()}`, name: { az: choice }, amounts: [], bought: false }
    : { key: ingredientKey(choice), name: choice.name, amounts: [], bought: false };

/** Puts an item first, where it can be seen. One that was bought is needed again. */
export function addItem(items: ShoppingItem[], item: ShoppingItem) {
  const existing = items.find(({ key }) => key === item.key);
  if (existing && !existing.bought) return items;
  return [item, ...items.filter((other) => other !== existing)];
}

/** Replaces the amount, including what came from recipes. */
export const setAmount = (items: ShoppingItem[], key: string, own?: Quantity) =>
  items.map((item) =>
    item.key === key
      ? { ...item, own, amounts: item.amounts.map(({ recipeId }) => ({ recipeId })) }
      : item,
  );

/** Brings back removed items, keeping changes made in the meantime. */
export const restoreItems = (items: ShoppingItem[], previous: ShoppingItem[]) => [
  ...items.filter((item) => !previous.some(({ key }) => key === item.key)),
  ...previous.map((item) => items.find(({ key }) => key === item.key) ?? item),
];

function amountsOf(item: ShoppingItem) {
  const amounts = item.amounts.flatMap(({ amount }) => amount ?? []);
  const parsed = amounts.map(parseAmount);
  return {
    quantities: total([item.own, ...parsed].flatMap((quantity) => quantity ?? [])),
    /** Amounts in words, such as "to taste". */
    others: amounts.filter((_, index) => !parsed[index]),
  };
}

/** The amount to start from when the user changes it. */
export const editableAmount = (item: ShoppingItem) =>
  item.own && item.amounts.every(({ amount }) => !amount)
    ? item.own
    : amountsOf(item).quantities[0];

type Local = (value: Localized) => string;

export function amountText(item: ShoppingItem, language: Language, local: Local) {
  const { quantities, others } = amountsOf(item);
  const texts = [...quantities.map((q) => quantityText(q, language)), ...others.map(local)];
  return [...new Set(texts)].join(' + ');
}

/** What is left to buy, as a message. */
export const shareText = (
  items: ShoppingItem[],
  title: string,
  language: Language,
  local: Local,
) =>
  [
    title,
    ...items
      .filter((item) => !item.bought)
      .map((item) => {
        const amount = amountText(item, language, local);
        return `• ${local(item.name)}${amount && `: ${amount}`}`;
      }),
  ].join('\n');

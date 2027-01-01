import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { loadCatalog, refreshCatalog } from './catalog';
import { dayKey, daysAgo } from './dates';
import type { Quantity } from './quantity';
import {
  type Catalog,
  pickRandom,
  type Recipe,
  type RecipeType,
  recipeTypes,
  suggestions,
} from './recipes';
import { addItem, addRecipes, restoreItems, setAmount, type ShoppingItem } from './shopping';

const STORAGE_KEY = 'menugram';
const REPEAT_AFTER_DAYS = 7;

type Menu = Record<RecipeType, number>;
type HistoryEntry = {
  recipeId: number;
  day: string;
  /** Copied from the recipe, so the entry outlives a recipe removed from the catalog. */
  title?: Recipe['title'];
  type?: RecipeType;
};

const historyEntry = ({ id, title, type }: Recipe, day: string): HistoryEntry => ({
  recipeId: id,
  day,
  title,
  type,
});

type State = {
  menu: Menu;
  menuDay: string;
  /** Newest first, at most one entry per recipe per day. */
  history: HistoryEntry[];
  /** Ingredient ids. */
  pantry: string[];
  /** Recipe ids. */
  favorites: number[];
  /** Ids of recipes that are never suggested, though they stay in the list. */
  hidden: number[];
  /** How long today's dishes may take. */
  maxMinutes?: number;
  shopping: ShoppingItem[];
};

const toggle = <T,>(list: T[], item: T) =>
  list.includes(item) ? list.filter((other) => other !== item) : [...list, item];

type Choosing = Pick<State, 'history' | 'favorites' | 'hidden' | 'maxMinutes'>;

function pick(recipes: Recipe[], type: RecipeType, state: Choosing, current?: number) {
  const since = daysAgo(REPEAT_AFTER_DAYS);
  const recent = state.history.filter((entry) => entry.day > since).map((e) => e.recipeId);
  return pickRandom(recipes, type, { ...state, current, recent }).id;
}

const newMenu = (recipes: Recipe[], state: Choosing, current?: Menu): Menu => ({
  main: pick(recipes, 'main', state, current?.main),
  soup: pick(recipes, 'soup', state, current?.soup),
  salad: pick(recipes, 'salad', state, current?.salad),
});

/** Replaces only the dishes that can no longer be suggested. */
function keepSuitable(recipes: Recipe[], state: State): State {
  const menu = { ...state.menu };
  for (const type of recipeTypes) {
    const suitable = suggestions(recipes, type, state).some(({ id }) => id === menu[type]);
    if (!suitable) menu[type] = pick(recipes, type, state, menu[type]);
  }
  return { ...state, menu };
}

/** Starts a new menu when the calendar day has changed. */
const forToday = (recipes: Recipe[], state: State): State =>
  state.menuDay === dayKey()
    ? state
    : { ...state, menu: newMenu(recipes, state, state.menu), menuDay: dayKey() };

function restore({ ingredients, recipes }: Catalog, saved: string | null): State {
  let parsed: Partial<State> = {};
  try {
    parsed = JSON.parse(saved ?? '{}') ?? {};
  } catch {
    // Unreadable data: start fresh.
  }
  const { menu, history = [], pantry = [], favorites = [], hidden = [], shopping = [] } = parsed;
  const choosing = { history, favorites, hidden, maxMinutes: parsed.maxMinutes };
  const exists = (id: number) => recipes.some((recipe) => recipe.id === id);
  const menuIsValid = menu && exists(menu.main) && exists(menu.soup) && exists(menu.salad);

  return forToday(recipes, {
    menu: menuIsValid ? menu : newMenu(recipes, choosing),
    menuDay: (menuIsValid && parsed.menuDay) || dayKey(),
    ...choosing,
    shopping,
    // Entries saved by earlier versions have no title yet.
    history: history.map((entry) => {
      const recipe = recipes.find(({ id }) => id === entry.recipeId);
      return recipe && !entry.title ? historyEntry(recipe, entry.day) : entry;
    }),
    pantry: pantry.filter((id) => ingredients.some((ingredient) => ingredient.id === id)),
  });
}

function storeValue(
  catalog: Catalog,
  state: State,
  setState: (update: (state: State) => State) => void,
) {
  const { recipes } = catalog;
  return {
    ...state,
    catalog,
    getRecipe: (id: number) => recipes.find((recipe) => recipe.id === id),
    isCookedToday: (recipeId: number) =>
      state.history.some((entry) => entry.recipeId === recipeId && entry.day === dayKey()),
    changeDish: (type: RecipeType) =>
      setState((s) => ({
        ...s,
        menu: { ...s.menu, [type]: pick(recipes, type, s, s.menu[type]) },
      })),
    changeMenu: () => setState((s) => ({ ...s, menu: newMenu(recipes, s, s.menu) })),
    addToHistory: (recipe: Recipe) =>
      setState((s) => ({ ...s, history: [historyEntry(recipe, dayKey()), ...s.history] })),
    removeFromHistory: (recipeId: number, day: string) =>
      setState((s) => ({
        ...s,
        history: s.history.filter((e) => e.recipeId !== recipeId || e.day !== day),
      })),
    restoreHistory: (history: HistoryEntry[]) => setState((s) => ({ ...s, history })),
    togglePantry: (id: string) =>
      setState((s) => ({ ...s, pantry: toggle(s.pantry, id) })),
    setPantry: (pantry: string[]) => setState((s) => ({ ...s, pantry })),
    setMaxMinutes: (maxMinutes?: number) =>
      setState((s) => keepSuitable(recipes, { ...s, maxMinutes })),
    toggleFavorite: (id: number) =>
      setState((s) => ({ ...s, favorites: toggle(s.favorites, id) })),
    toggleHidden: (id: number) =>
      setState((s) => keepSuitable(recipes, { ...s, hidden: toggle(s.hidden, id) })),
    /** Adds the missing ingredients of recipes, or a single item. */
    addToShopping: (added: Recipe[] | ShoppingItem) =>
      setState((s) => ({
        ...s,
        shopping: Array.isArray(added)
          ? addRecipes(s.shopping, added, s.pantry, catalog)
          : addItem(s.shopping, added),
      })),
    toggleBought: (key: string) =>
      setState((s) => ({
        ...s,
        shopping: s.shopping.map((item) =>
          item.key === key ? { ...item, bought: !item.bought } : item,
        ),
      })),
    setShoppingAmount: (key: string, amount?: Quantity) =>
      setState((s) => ({ ...s, shopping: setAmount(s.shopping, key, amount) })),
    removeFromShopping: (keys: string[]) =>
      setState((s) => ({ ...s, shopping: s.shopping.filter(({ key }) => !keys.includes(key)) })),
    restoreShopping: (previous: ShoppingItem[]) =>
      setState((s) => ({ ...s, shopping: restoreItems(s.shopping, previous) })),
  };
}

const StoreContext = createContext<ReturnType<typeof storeValue> | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [state, setState] = useState<State | null>(null);

  useEffect(() => {
    async function load() {
      const loaded = await loadCatalog();
      const saved = await AsyncStorage.getItem(STORAGE_KEY).catch(() => null);
      setCatalog(loaded);
      setState(restore(loaded, saved));
      refreshCatalog();
    }
    load();
  }, []);

  useEffect(() => {
    if (!catalog) return;
    const subscription = AppState.addEventListener('change', (status) => {
      if (status !== 'active') return;
      setState((s) => s && forToday(catalog.recipes, s));
      refreshCatalog();
    });
    return () => subscription.remove();
  }, [catalog]);

  useEffect(() => {
    if (state) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(console.warn);
  }, [state]);

  if (!catalog || !state) return null;

  const value = storeValue(catalog, state, (update) => setState((s) => s && update(s)));
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside StoreProvider');
  return store;
}

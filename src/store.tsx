import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { loadCatalog, refreshCatalog } from './catalog';
import { dayKey, daysAgo } from './dates';
import { type Catalog, pickRandom, type Recipe, type RecipeType } from './recipes';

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
};

function pick(recipes: Recipe[], type: RecipeType, history: HistoryEntry[], current?: number) {
  const since = daysAgo(REPEAT_AFTER_DAYS);
  const avoid = history.filter((entry) => entry.day > since).map((entry) => entry.recipeId);
  if (current) avoid.push(current);
  return pickRandom(recipes, type, avoid).id;
}

const newMenu = (recipes: Recipe[], history: HistoryEntry[], current?: Menu): Menu => ({
  main: pick(recipes, 'main', history, current?.main),
  soup: pick(recipes, 'soup', history, current?.soup),
  salad: pick(recipes, 'salad', history, current?.salad),
});

/** Starts a new menu when the calendar day has changed. */
const forToday = (recipes: Recipe[], state: State): State =>
  state.menuDay === dayKey()
    ? state
    : { ...state, menu: newMenu(recipes, state.history, state.menu), menuDay: dayKey() };

function restore({ ingredients, recipes }: Catalog, saved: string | null): State {
  let parsed: Partial<State> = {};
  try {
    parsed = JSON.parse(saved ?? '{}') ?? {};
  } catch {
    // Unreadable data: start fresh.
  }
  const { menu, history = [], pantry = [] } = parsed;
  const exists = (id: number) => recipes.some((recipe) => recipe.id === id);
  const menuIsValid = menu && exists(menu.main) && exists(menu.soup) && exists(menu.salad);

  return forToday(recipes, {
    menu: menuIsValid ? menu : newMenu(recipes, history),
    menuDay: (menuIsValid && parsed.menuDay) || dayKey(),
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
        menu: { ...s.menu, [type]: pick(recipes, type, s.history, s.menu[type]) },
      })),
    changeMenu: () => setState((s) => ({ ...s, menu: newMenu(recipes, s.history, s.menu) })),
    addToHistory: (recipe: Recipe) =>
      setState((s) => ({ ...s, history: [historyEntry(recipe, dayKey()), ...s.history] })),
    removeFromHistory: (recipeId: number, day: string) =>
      setState((s) => ({
        ...s,
        history: s.history.filter((e) => e.recipeId !== recipeId || e.day !== day),
      })),
    togglePantry: (id: string) =>
      setState((s) => ({
        ...s,
        pantry: s.pantry.includes(id)
          ? s.pantry.filter((item) => item !== id)
          : [...s.pantry, id],
      })),
    clearPantry: () => setState((s) => ({ ...s, pantry: [] })),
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

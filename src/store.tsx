import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { dayKey, daysAgo } from './dates';
import { getRecipe, pickRandom, type RecipeType } from './recipes';

const STORAGE_KEY = 'menugram';
const REPEAT_AFTER_DAYS = 7;

type Menu = Record<RecipeType, number>;
type HistoryEntry = { recipeId: number; day: string };

type State = {
  menu: Menu;
  menuDay: string;
  /** Newest first, at most one entry per recipe per day. */
  history: HistoryEntry[];
  pantry: string[];
};

function pick(type: RecipeType, history: HistoryEntry[], current?: number) {
  const since = daysAgo(REPEAT_AFTER_DAYS);
  const avoid = history.filter((entry) => entry.day > since).map((entry) => entry.recipeId);
  if (current) avoid.push(current);
  return pickRandom(type, avoid).id;
}

const newMenu = (history: HistoryEntry[], current?: Menu): Menu => ({
  main: pick('main', history, current?.main),
  soup: pick('soup', history, current?.soup),
  salad: pick('salad', history, current?.salad),
});

/** Starts a new menu when the calendar day has changed. */
const forToday = (state: State): State =>
  state.menuDay === dayKey()
    ? state
    : { ...state, menu: newMenu(state.history, state.menu), menuDay: dayKey() };

function restore(saved: string | null): State {
  let parsed: Partial<State> = {};
  try {
    parsed = JSON.parse(saved ?? '{}') ?? {};
  } catch {
    // Unreadable data: start fresh.
  }
  const history = (parsed.history ?? []).filter((entry) => getRecipe(entry.recipeId));
  const { menu } = parsed;
  const menuIsValid =
    menu && getRecipe(menu.main) && getRecipe(menu.soup) && getRecipe(menu.salad);

  return forToday({
    menu: menuIsValid ? menu : newMenu(history),
    menuDay: (menuIsValid && parsed.menuDay) || dayKey(),
    history,
    pantry: parsed.pantry ?? [],
  });
}

function useStoreValue(state: State, setState: (update: (state: State) => State) => void) {
  return {
    ...state,
    isCookedToday: (recipeId: number) =>
      state.history.some((entry) => entry.recipeId === recipeId && entry.day === dayKey()),
    changeDish: (type: RecipeType) =>
      setState((s) => ({
        ...s,
        menu: { ...s.menu, [type]: pick(type, s.history, s.menu[type]) },
      })),
    changeMenu: () => setState((s) => ({ ...s, menu: newMenu(s.history, s.menu) })),
    addToHistory: (recipeId: number) =>
      setState((s) => ({ ...s, history: [{ recipeId, day: dayKey() }, ...s.history] })),
    removeFromHistory: (recipeId: number, day: string) =>
      setState((s) => ({
        ...s,
        history: s.history.filter((e) => e.recipeId !== recipeId || e.day !== day),
      })),
    togglePantry: (name: string) =>
      setState((s) => ({
        ...s,
        pantry: s.pantry.includes(name)
          ? s.pantry.filter((item) => item !== name)
          : [...s.pantry, name],
      })),
    clearPantry: () => setState((s) => ({ ...s, pantry: [] })),
  };
}

const StoreContext = createContext<ReturnType<typeof useStoreValue> | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .catch(() => null)
      .then((saved) => setState(restore(saved)));

    const subscription = AppState.addEventListener('change', (status) => {
      if (status === 'active') setState((s) => s && forToday(s));
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (state) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(console.warn);
  }, [state]);

  const value = useStoreValue(state ?? emptyState, (update) => setState((s) => s && update(s)));

  return state && <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

const emptyState: State = {
  menu: { main: 0, soup: 0, salad: 0 },
  menuDay: '',
  history: [],
  pantry: [],
};

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside StoreProvider');
  return store;
}

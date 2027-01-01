import AsyncStorage from '@react-native-async-storage/async-storage';

import bundled from './data/catalog.json';
import { dayKey } from './dates';
import { type Catalog, recipeTypes } from './recipes';

const CATALOG_KEY = 'catalog';
const CHECKED_KEY = 'catalog-checked';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

/** Guards against an empty or partial download replacing good data. */
export const isCatalog = (value: any): value is Catalog =>
  Array.isArray(value?.ingredients) &&
  Array.isArray(value?.recipes) &&
  recipeTypes.every((type) => value.recipes.some((recipe: any) => recipe.type === type));

/** The last downloaded catalog, or the one shipped with the app. */
export async function loadCatalog(): Promise<Catalog> {
  try {
    const saved = JSON.parse((await AsyncStorage.getItem(CATALOG_KEY)) ?? 'null');
    if (isCatalog(saved)) return saved;
  } catch {
    // Unreadable data: use the bundled catalog.
  }
  return bundled as Catalog;
}

/**
 * Downloads the catalog at most once a day. It is used from the next app start,
 * so the lists never change while someone is reading them.
 */
export async function refreshCatalog() {
  if (!url || !key) return;
  try {
    if ((await AsyncStorage.getItem(CHECKED_KEY)) === dayKey()) return;
    const response = await fetch(`${url}/rest/v1/rpc/catalog`, { headers: { apikey: key } });
    if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
    const catalog = await response.json();
    if (!isCatalog(catalog)) throw new Error('Catalog response is incomplete');
    await AsyncStorage.setItem(CATALOG_KEY, JSON.stringify(catalog));
    await AsyncStorage.setItem(CHECKED_KEY, dayKey());
  } catch (error) {
    // Offline or server trouble: keep the current catalog and retry on the next start.
    console.log('Catalog not refreshed:', error);
  }
}

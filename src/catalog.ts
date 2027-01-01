import AsyncStorage from '@react-native-async-storage/async-storage';

import bundled from './data/catalog.json';
import { type Catalog, recipeTypes } from './recipes';

const CATALOG_KEY = 'catalog';
const CHECKED_KEY = 'catalog-checked';
const CHECK_INTERVAL = 60 * 60 * 1000;

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

/** Guards against an empty or partial download replacing good data. */
export const isCatalog = (value: any): value is Catalog =>
  Array.isArray(value?.ingredients) &&
  Array.isArray(value?.recipes) &&
  recipeTypes.every((type) => value.recipes.some((recipe: any) => recipe.type === type));

/**
 * The last downloaded catalog, or the one shipped with the app. A download made before
 * the app was updated is dropped, because the shipped catalog is newer.
 */
export async function loadCatalog(): Promise<Catalog> {
  try {
    const saved = JSON.parse((await AsyncStorage.getItem(CATALOG_KEY)) ?? 'null');
    if (isCatalog(saved?.catalog) && saved.bundled === bundled.version) return saved.catalog;
    await AsyncStorage.removeItem(CHECKED_KEY);
  } catch {
    // Unreadable data: use the bundled catalog.
  }
  return bundled as Catalog;
}

/**
 * Downloads the catalog at most once an hour. It is used from the next app start,
 * so the lists never change while someone is reading them.
 */
export async function refreshCatalog() {
  if (!url || !key) return;
  try {
    const checked = Number(await AsyncStorage.getItem(CHECKED_KEY));
    if (Date.now() - checked < CHECK_INTERVAL) return;
    const response = await fetch(`${url}/rest/v1/rpc/catalog`, { headers: { apikey: key } });
    if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
    const catalog = await response.json();
    if (!isCatalog(catalog)) throw new Error('Catalog response is incomplete');
    await AsyncStorage.setItem(CATALOG_KEY, JSON.stringify({ bundled: bundled.version, catalog }));
    await AsyncStorage.setItem(CHECKED_KEY, String(Date.now()));
  } catch (error) {
    // Offline or server trouble: keep the current catalog and retry on the next start.
    console.log('Catalog not refreshed:', error);
  }
}

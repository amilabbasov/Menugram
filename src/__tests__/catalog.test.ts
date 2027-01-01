import AsyncStorage from '@react-native-async-storage/async-storage';

import bundled from '../data/catalog.json';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

process.env.EXPO_PUBLIC_SUPABASE_URL = 'https://example.test';
process.env.EXPO_PUBLIC_SUPABASE_KEY = 'key';
// Loaded after the variables are set, because the module reads them once.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { loadCatalog, refreshCatalog } = require('../catalog') as typeof import('../catalog');

const respond = (ok: boolean, body: unknown) =>
  jest.fn().mockResolvedValue({ ok, status: ok ? 200 : 500, json: async () => body });

const updated = { ...bundled, recipes: bundled.recipes.slice(1) };

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

test('uses the bundled catalog until one is downloaded, then asks once an hour', async () => {
  const request = (globalThis.fetch = respond(true, updated));
  expect(await loadCatalog()).toEqual(bundled);

  await refreshCatalog();
  await refreshCatalog();

  expect(request).toHaveBeenCalledTimes(1);
  expect(request).toHaveBeenCalledWith('https://example.test/rest/v1/rpc/catalog', {
    headers: { apikey: 'key' },
  });
  expect(await loadCatalog()).toEqual(updated);

  jest.spyOn(Date, 'now').mockReturnValue(Date.now() + 61 * 60 * 1000);
  await refreshCatalog();
  expect(request).toHaveBeenCalledTimes(2);
  jest.restoreAllMocks();
});

test('a catalog downloaded before an app update gives way to the shipped one', async () => {
  const saved = { bundled: 'older', catalog: updated };
  await AsyncStorage.setItem('catalog', JSON.stringify(saved));
  await AsyncStorage.setItem('catalog-checked', String(Date.now()));
  const request = (globalThis.fetch = respond(true, updated));

  expect(await loadCatalog()).toEqual(bundled);
  await refreshCatalog();
  expect(request).toHaveBeenCalledTimes(1);
});

test.each([
  ['offline', () => jest.fn().mockRejectedValue(new Error('offline'))],
  ['a server error', () => respond(false, {})],
  ['an empty catalog', () => respond(true, { ingredients: [], recipes: [] })],
])('keeps the current catalog and retries after %s', async (_, makeFetch) => {
  const request = (globalThis.fetch = makeFetch());
  await refreshCatalog();
  await refreshCatalog();
  expect(request).toHaveBeenCalledTimes(2);
  expect(await loadCatalog()).toEqual(bundled);
});

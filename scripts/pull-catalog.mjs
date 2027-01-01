// Saves the published recipes from Supabase as the catalog bundled with the app.
import { writeFile } from 'node:fs/promises';

const { EXPO_PUBLIC_SUPABASE_URL: url, EXPO_PUBLIC_SUPABASE_KEY: key } = process.env;
if (!url || !key) throw new Error('Fill in .env.local first, see .env.example');

const response = await fetch(`${url}/rest/v1/rpc/catalog`, { headers: { apikey: key } });
if (!response.ok) throw new Error(`${response.status} ${await response.text()}`);

const { ingredients, recipes } = await response.json();
if (!recipes?.length) throw new Error('No published recipes, nothing was changed');

const lines = (rows) => `[\n${rows.map((row) => `  ${JSON.stringify(row)}`).join(',\n')}\n]`;
await writeFile(
  new URL('../src/data/catalog.json', import.meta.url),
  `{"version": "${new Date().toISOString()}",\n"ingredients": ${lines(ingredients)},\n"recipes": ${lines(recipes)}}\n`,
);
console.log(`Saved ${recipes.length} recipes and ${ingredients.length} ingredients`);

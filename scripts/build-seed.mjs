// Checks content/<name>.json and writes supabase/seeds/<name>.sql.
// Usage: npm run build-seed -- caucasus
import { readFile, writeFile } from 'node:fs/promises';

const name = process.argv[2];
if (!name) throw new Error('Usage: npm run build-seed -- <name>');

const root = new URL('../', import.meta.url);
const read = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const { ingredients, recipes } = await read(`content/${name}.json`);
const { ingredients: existing } = await read('src/data/catalog.json');

const languages = ['az', 'en', 'ru'];
const known = new Map([...existing, ...ingredients].map((item) => [item.id, item]));
const problems = [];

/** Numbers in a text, so that translations can be compared: "1,5 kq" and "1.5 kg" are equal. */
const numbers = (text) =>
  (text.replace(/(\d),(\d)/g, '$1.$2').match(/\d+(\.\d+)?/g) ?? []).sort().join(' ');

// English words that stand for an ingredient, when its id is not enough.
const words = {
  eggplant: ['aubergine'],
  'fava-beans': ['beans'],
  'red-beans': ['beans'],
  'green-beans': ['beans'],
  'minced-meat': ['lamb', 'meat'],
  'lamb-offal': ['offal', 'liver'],
  lamb: ['lamb', 'meat'],
  beef: ['beef', 'meat'],
  'white-fish': ['fish'],
  'grape-leaves': ['leaves'],
  'blue-fenugreek': ['fenugreek'],
  'coriander-seed': ['coriander'],
  'sour-plum-paste': ['plum'],
  'dried-sour-plum': ['plums'],
  'pomegranate-sauce': ['pomegranate sauce'],
  'bell-pepper': ['peppers', 'pepper'],
  'chili-pepper': ['chilli'],
  'tail-fat': ['fat'],
  'green-onion': ['spring onions', 'herbs', 'greens'],
  'green-peas': ['peas'],
  'dried-apricot': ['apricots'],
  'tomato-paste': ['tomato paste'],
  'white-cheese': ['cheese'],
  suluguni: ['cheese'],
  zucchini: ['courgette'],
  cilantro: ['cilantro', 'herbs', 'greens'],
  dill: ['dill', 'herbs', 'greens'],
  mint: ['mint', 'herbs', 'greens'],
  basil: ['basil', 'herbs'],
  'black-pepper': ['pepper', 'season'],
  salt: ['salt', 'salted', 'season'],
};
const contains = (steps, word) => new RegExp(`\\b${word}(e?s)?\\b`, 'i').test(steps);
const mentions = (steps, id) =>
  (words[id] ?? [id.replaceAll('-', ' ')]).some((word) => contains(steps, word));

const seen = new Set();
for (const recipe of recipes) {
  const report = (message) => problems.push(`${recipe.id} ${recipe.title.az}: ${message}`);
  const ids = recipe.ingredients.flatMap((item) => item.any);
  const steps = recipe.steps.en.join(' ');

  for (const key of [recipe.id, ...languages.map((lang) => lang + recipe.title[lang])]) {
    if (seen.has(key)) report(`duplicate ${key}`);
    seen.add(key);
  }
  if (recipe.minutes < 5 || recipe.minutes > 300) report(`unlikely time ${recipe.minutes}`);
  if (!/^\d+(–\d+)?$/.test(recipe.servings)) report(`bad servings ${recipe.servings}`);
  if (!ids.includes('salt')) report('no salt');

  for (const item of recipe.ingredients) {
    for (const lang of languages) {
      if (!item.name[lang] || !item.amount[lang]) report(`no ${lang} for ${item.name.az}`);
      if (numbers(item.amount[lang]) !== numbers(item.amount.az)) report(`amounts differ: ${item.name.az}`);
    }
    for (const id of item.any) if (!known.has(id)) report(`unknown ingredient ${id}`);
    if (!item.any.some((id) => mentions(steps, id))) report(`unused ingredient ${item.name.en}`);
  }

  for (const lang of languages) {
    if (recipe.steps[lang].length !== recipe.steps.az.length) report(`${lang} has other steps`);
    recipe.steps.az.forEach((step, index) => {
      if (numbers(step) !== numbers(recipe.steps[lang][index] ?? ''))
        report(`numbers differ in ${lang} step ${index + 1}`);
    });
  }

  // Ingredients that appear in the steps but not in the list.
  for (const id of ['egg', 'flour', 'butter', 'oil', 'milk', 'yogurt', 'garlic', 'onion', 'rice',
    'tomato', 'potato', 'walnut', 'saffron', 'vinegar', 'sugar', 'yeast', 'cilantro', 'basil',
    'sumac', 'turmeric', 'cheese', 'lavash', 'chickpeas', 'raisin', 'mayonnaise', 'eggplant']) {
    const listed = ids.some((used) => used === id || used.endsWith(`-${id}`) || used.startsWith(`${id}-`))
      || (id === 'cheese' && ids.some((used) => ['suluguni', 'mozzarella'].includes(used)));
    const word = id === 'eggplant' ? 'aubergine' : id;
    if (!listed && contains(steps.replace(/chickpea-sized/g, ''), word)) report(`steps use ${id}, which is not listed`);
  }

  // Food safety.
  if (ids.includes('chicken') && !steps.includes('74°C')) report('chicken without 74°C');
  const rawBeans = recipe.ingredients.some(
    (item) => item.any.includes('red-beans') && !/canned/.test(item.name.en),
  );
  if (rawBeans && !/boil hard for 10 minutes/.test(steps)) report('beans need a hard boil');
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const text = (value) => (value === null ? 'null' : `'${String(value).replaceAll("'", "''")}'`);
const json = (value) => text(JSON.stringify(value));
const insert = (table, columns, rows) =>
  rows.length === 0 ? '' : `insert into public.${table} (${columns}) values\n${rows.map((row) => `  (${row.join(', ')})`).join(',\n')}\non conflict (id) do nothing;\n`;

await writeFile(
  new URL(`supabase/seeds/${name}.sql`, root),
  `-- Generated from content/${name}.json. Existing rows are left alone.\n\n${insert(
    'ingredients',
    'id, name, staple',
    ingredients.map((i) => [text(i.id), json(i.name), i.staple]),
  )}\n${insert(
    'recipes',
    'id, type, cuisine, minutes, servings, title, ingredients, steps, published',
    recipes.map((r) => [
      r.id, text(r.type), text(r.cuisine), r.minutes, text(r.servings),
      json(r.title), json(r.ingredients), json(r.steps), true,
    ]),
  )}\nselect setval(pg_get_serial_sequence('public.recipes', 'id'), (select max(id) from public.recipes));\n`,
);
console.log(`${recipes.length} recipes passed the checks`);

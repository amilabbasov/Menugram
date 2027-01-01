// Extracts the icons used by the app from the full icon fonts, which are over 1.5 MB together.
// To add an icon, put its name below and run: npm run build-icons
// Names: https://icons.expo.fyi
import { readFile, writeFile } from 'node:fs/promises';
import subsetFont from 'subset-font';

const icons = {
  Ionicons: [
    'add', 'basket', 'checkmark', 'checkmark-circle', 'chevron-forward', 'close',
    'ellipse-outline',
    'heart', 'heart-outline', 'refresh', 'remove', 'search', 'settings-outline', 'share-outline',
    'trash-outline',
  ],
  MaterialCommunityIcons: ['bowl-mix', 'leaf', 'pot-steam'],
};

const source = new URL(
  '../node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/',
  import.meta.url,
);
const target = new URL('../src/icons/', import.meta.url);

const glyphs = {};
for (const [family, names] of Object.entries(icons)) {
  const codes = JSON.parse(await readFile(new URL(`glyphmaps/${family}.json`, source), 'utf8'));
  const unknown = names.filter((name) => !codes[name]);
  if (unknown.length > 0) throw new Error(`Not in ${family}: ${unknown.join(', ')}`);

  glyphs[family] = Object.fromEntries(names.map((name) => [name, codes[name]]));
  const font = await readFile(new URL(`Fonts/${family}.ttf`, source));
  const text = String.fromCodePoint(...Object.values(glyphs[family]));
  const subset = await subsetFont(font, text, { targetFormat: 'truetype' });
  await writeFile(new URL(`${family}.ttf`, target), subset);
  console.log(`${family}: ${names.length} icons, ${font.length} → ${subset.length} bytes`);
}
await writeFile(new URL('glyphs.json', target), `${JSON.stringify(glyphs, null, 2)}\n`);

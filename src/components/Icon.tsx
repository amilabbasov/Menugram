import createIconSet from '@expo/vector-icons/createIconSet';

import glyphs from '@/icons/glyphs.json';

// Only the icons listed in scripts/build-icons.mjs, instead of the full fonts.
export const Icon = createIconSet(
  glyphs.Ionicons,
  'MenugramIcons',
  require('@/icons/Ionicons.ttf'),
);

export const DishIcon = createIconSet(
  glyphs.MaterialCommunityIcons,
  'MenugramDishIcons',
  require('@/icons/MaterialCommunityIcons.ttf'),
);

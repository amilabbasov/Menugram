import { useColorScheme } from 'react-native';

import type { RecipeType } from './recipes';

type TypeColor = {
  /** A quiet tint behind cards, headers and icons. */
  surface: string;
  /** Icons and short labels on the surface. */
  strong: string;
};

const light = {
  colors: {
    background: '#FFFFFF',
    text: '#191918',
    muted: '#6B6A66',
    line: '#E9E8E4',
    fill: '#F3F3F0',
    /** Main buttons are ink, so the dishes bring the only color. */
    accent: '#191918',
    onAccent: '#FFFFFF',
    /** Highlights selected icons and tabs. */
    tint: '#C8381D',
  },
  /** Each kind of dish has its own color: tomato, butter and fresh herbs. */
  typeColors: {
    main: { surface: '#FFDFD4', strong: '#B03218' },
    soup: { surface: '#FFEBA8', strong: '#7D5200' },
    salad: { surface: '#D9EEC6', strong: '#2C6527' },
  } as Record<RecipeType, TypeColor>,
};

type Palette = typeof light;

const dark: Palette = {
  colors: {
    background: '#121211',
    text: '#F4F3EF',
    muted: '#A3A19B',
    line: '#2C2B29',
    fill: '#242422',
    accent: '#F4F3EF',
    onAccent: '#191918',
    tint: '#FF9478',
  },
  typeColors: {
    main: { surface: '#45241B', strong: '#FFA48C' },
    soup: { surface: '#3F3214', strong: '#F7CF66' },
    salad: { surface: '#25391F', strong: '#A9DC8F' },
  },
};

const withText = (palette: Palette) => ({
  ...palette,
  text: {
    title: { fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -0.8, color: palette.colors.text },
    heading: { fontSize: 22, lineHeight: 28, fontWeight: '700', letterSpacing: -0.3, color: palette.colors.text },
    body: { fontSize: 17, lineHeight: 24, color: palette.colors.text },
    small: { fontSize: 15, lineHeight: 20, color: palette.colors.muted },
  } as const,
});

export type Theme = ReturnType<typeof withText>;

const themes = { light: withText(light), dark: withText(dark) };

const useScheme = () => (useColorScheme() === 'dark' ? 'dark' : 'light');

export const useTheme = () => themes[useScheme()];

/** Builds the styles once per color scheme and returns a hook that picks the current ones. */
export function themed<T>(create: (theme: Theme) => T) {
  const styles = { light: create(themes.light), dark: create(themes.dark) };
  return () => styles[useScheme()];
}

export const space = { xs: 4, s: 8, m: 16, l: 24, xl: 32 };

export const radius = { m: 16, l: 28, full: 999 };

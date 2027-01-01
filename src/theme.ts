import { useColorScheme } from 'react-native';

import type { RecipeType } from './recipes';

type TypeColor = {
  background: string;
  text: string;
  soft: string;
  strong: string;
  statusBar: 'light' | 'dark';
};

const light = {
  colors: {
    background: '#FFFFFF',
    text: '#1D1917',
    muted: '#6F6863',
    line: '#ECE9E7',
    fill: '#F4F2F1',
    accent: '#A3213A',
    onAccent: '#FFFFFF',
    /** The accent for text and icons on the background. */
    tint: '#A3213A',
  },
  /** Each kind of dish has its own color: pomegranate, saffron and fresh herbs. */
  typeColors: {
    main: { background: '#A3213A', text: '#FFFFFF', soft: '#FBE9EC', strong: '#A3213A', statusBar: 'light' },
    soup: { background: '#F6B93B', text: '#3A2400', soft: '#FFF2D6', strong: '#8A5600', statusBar: 'dark' },
    salad: { background: '#1F6B48', text: '#FFFFFF', soft: '#E3F2EA', strong: '#1F6B48', statusBar: 'light' },
  } as Record<RecipeType, TypeColor>,
};

type Palette = typeof light;

const dark: Palette = {
  colors: {
    background: '#141110',
    text: '#F5F1EF',
    muted: '#A79E99',
    line: '#2F2A28',
    fill: '#272220',
    accent: '#B32A45',
    onAccent: '#FFFFFF',
    tint: '#F58CA0',
  },
  typeColors: {
    main: { background: '#98203A', text: '#FFFFFF', soft: '#3E1A22', strong: '#F79BAC', statusBar: 'light' },
    soup: { background: '#E3A62F', text: '#2E1C00', soft: '#3B2B0E', strong: '#F6C35C', statusBar: 'dark' },
    salad: { background: '#1F6B48', text: '#FFFFFF', soft: '#16321F', strong: '#86D6AB', statusBar: 'light' },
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

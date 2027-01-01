import type { RecipeType } from './recipes';

export const colors = {
  background: '#FFFFFF',
  text: '#1D1917',
  muted: '#6F6863',
  line: '#ECE9E7',
  fill: '#F4F2F1',
  accent: '#A3213A',
  onAccent: '#FFFFFF',
};

/** Each kind of dish has its own color: pomegranate, saffron and fresh herbs. */
export const typeColors: Record<
  RecipeType,
  { background: string; text: string; soft: string; strong: string; statusBar: 'light' | 'dark' }
> = {
  main: { background: '#A3213A', text: '#FFFFFF', soft: '#FBE9EC', strong: '#A3213A', statusBar: 'light' },
  soup: { background: '#F6B93B', text: '#3A2400', soft: '#FFF2D6', strong: '#8A5600', statusBar: 'dark' },
  salad: { background: '#1F6B48', text: '#FFFFFF', soft: '#E3F2EA', strong: '#1F6B48', statusBar: 'light' },
};

export const space = { xs: 4, s: 8, m: 16, l: 24, xl: 32 };

export const radius = { m: 16, l: 28, full: 999 };

export const text = {
  title: { fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -0.8, color: colors.text },
  heading: { fontSize: 22, lineHeight: 28, fontWeight: '700', letterSpacing: -0.3, color: colors.text },
  body: { fontSize: 17, lineHeight: 24, color: colors.text },
  small: { fontSize: 15, lineHeight: 20, color: colors.muted },
} as const;

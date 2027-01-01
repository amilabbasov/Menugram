export const colors = {
  background: '#FFFFFF',
  text: '#1C1B1A',
  muted: '#6B6864',
  line: '#E7E4E0',
  fill: '#F5F3F0',
  accent: '#B93E26',
  onAccent: '#FFFFFF',
};

export const space = { xs: 4, s: 8, m: 16, l: 24, xl: 32 };

export const radius = 12;

export const text = {
  title: { fontSize: 30, fontWeight: '700', color: colors.text },
  heading: { fontSize: 20, fontWeight: '600', color: colors.text },
  body: { fontSize: 17, lineHeight: 24, color: colors.text },
  small: { fontSize: 15, lineHeight: 20, color: colors.muted },
} as const;

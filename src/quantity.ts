import type { Localized } from './recipes';
import type { Language } from './strings';

export type Unit =
  | 'piece' | 'g' | 'kg' | 'ml' | 'l' | 'bunch' | 'pack'
  | 'clove' | 'head' | 'tbsp' | 'tsp' | 'pinch';
export type Quantity = { value: number; unit: Unit };

/** The units offered when setting an amount. Others only come from recipes. */
export const commonUnits: Unit[] = ['piece', 'g', 'kg', 'ml', 'l', 'bunch', 'pack'];

/** Forms: one, several and, in Russian, many. A single form never changes. */
const unitNames: Record<Language, Record<Unit, string[]>> = {
  az: {
    piece: ['ədəd'], g: ['q'], kg: ['kq'], ml: ['ml'], l: ['l'], bunch: ['dəstə'], pack: ['paket'],
    clove: ['diş'], head: ['baş'], tbsp: ['x.q.'], tsp: ['ç.q.'], pinch: ['çimdik'],
  },
  en: {
    piece: ['pcs'], g: ['g'], kg: ['kg'], ml: ['ml'], l: ['l'], bunch: ['bunch', 'bunches'],
    pack: ['pack', 'packs'], clove: ['clove', 'cloves'], head: ['head', 'heads'], tbsp: ['tbsp'],
    tsp: ['tsp'], pinch: ['pinch', 'pinches'],
  },
  ru: {
    piece: ['шт.'], g: ['г'], kg: ['кг'], ml: ['мл'], l: ['л'],
    bunch: ['пучок', 'пучка', 'пучков'], pack: ['пачка', 'пачки', 'пачек'],
    clove: ['зубчик', 'зубчика', 'зубчиков'], head: ['головка', 'головки', 'головок'],
    tbsp: ['ст. л.'], tsp: ['ч. л.'], pinch: ['щепотка', 'щепотки', 'щепоток'],
  },
};

function form(value: number, language: Language) {
  if (language !== 'ru') return value > 1 ? 1 : 0;
  if (!Number.isInteger(value)) return 1;
  const [ten, hundred] = [value % 10, value % 100];
  if (ten === 1 && hundred !== 11) return 0;
  return ten >= 2 && ten <= 4 && (hundred < 12 || hundred > 14) ? 1 : 2;
}

export function unitName(unit: Unit, language: Language, value = 1) {
  const names = unitNames[language][unit];
  return names[form(value, language)] ?? names[0];
}

const large: Partial<Record<Unit, { unit: Unit; factor: number }>> = {
  kg: { unit: 'g', factor: 1000 },
  l: { unit: 'ml', factor: 1000 },
};
const isMetric = (unit: Unit) => ['g', 'kg', 'ml', 'l'].includes(unit);
const round = (value: number) => Math.round(value * 1000) / 1000;

export const numberText = (value: number, language: Language) =>
  String(round(value)).replace('.', language === 'en' ? '.' : ',');

/** Reads what the user typed. Undefined when it is not a positive number. */
export function parseNumber(text: string) {
  const value = Number(text.trim().replace(',', '.'));
  return value > 0 && value < 100000 ? round(value) : undefined;
}

const fractions: Record<string, string> = { 0.25: '¼', 0.5: '½', 0.75: '¾' };

export function quantityText({ value, unit }: Quantity, language: Language): string {
  if (unit === 'g' && value >= 1000) return quantityText({ value: value / 1000, unit: 'kg' }, language);
  if (unit === 'ml' && value >= 1000) return quantityText({ value: value / 1000, unit: 'l' }, language);
  const fraction = isMetric(unit) ? undefined : fractions[value % 1];
  const number = fraction
    ? `${Math.floor(value) || ''}${fraction}`
    : numberText(value, language);
  return `${number} ${unitName(unit, language, value)}`;
}

/** Reads a recipe amount such as "1,5 kq" or "1/2 dəstə". Undefined for "zövqə görə". */
export function parseAmount({ az }: Localized): Quantity | undefined {
  const match = az.match(/^(\d+(?:[.,]\d+)?)(?:\/(\d+))? (.+)$/);
  if (!match) return undefined;
  const unit = (Object.keys(unitNames.az) as Unit[]).find((key) => unitNames.az[key][0] === match[3]);
  const value = (parseNumber(match[1]) ?? 0) / Number(match[2] ?? 1);
  return unit && value > 0 ? { value: round(value), unit } : undefined;
}

/** Adds up what can be added: 500 g and 1 kg, but not 2 pieces and 1 bunch. */
export function total(quantities: Quantity[]): Quantity[] {
  const sums = new Map<Unit, number>();
  for (const { value, unit } of quantities) {
    const base = large[unit] ?? { unit, factor: 1 };
    sums.set(base.unit, (sums.get(base.unit) ?? 0) + value * base.factor);
  }
  return [...sums].map(([unit, value]) => ({ unit, value: round(value) }));
}

export const stepOf = (unit: Unit) =>
  unit === 'g' || unit === 'ml' ? 50 : unit === 'kg' || unit === 'l' ? 0.5 : 1;

/** Changes the unit, keeping the amount where that makes sense. */
export function convert(quantity: Quantity | undefined, unit: Unit): Quantity {
  if (quantity) {
    const from = large[quantity.unit] ?? { unit: quantity.unit, factor: 1 };
    const to = large[unit] ?? { unit, factor: 1 };
    if (from.unit === to.unit) {
      return { unit, value: round((quantity.value * from.factor) / to.factor) };
    }
    if (!isMetric(quantity.unit) && !isMetric(unit)) return { unit, value: quantity.value };
  }
  return { unit, value: unit === 'g' || unit === 'ml' ? 100 : 1 };
}

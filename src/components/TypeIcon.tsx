import type { RecipeType } from '@/recipes';

import { DishIcon } from './Icon';

const icons = { main: 'pot-steam', soup: 'bowl-mix', salad: 'leaf' } as const;

type Props = { type: RecipeType; size: number; color: string };

export function TypeIcon({ type, size, color }: Props) {
  return <DishIcon name={icons[type]} size={size} color={color} />;
}

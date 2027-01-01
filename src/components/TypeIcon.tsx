import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import type { RecipeType } from '@/recipes';

const icons = { main: 'pot-steam', soup: 'bowl-mix', salad: 'leaf' } as const;

type Props = { type: RecipeType; size: number; color: string };

export function TypeIcon({ type, size, color }: Props) {
  return <MaterialCommunityIcons name={icons[type]} size={size} color={color} />;
}

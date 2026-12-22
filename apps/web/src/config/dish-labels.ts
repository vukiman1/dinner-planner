import { DishKind } from '@dinner-planner/shared/dish'

export const DISH_KIND_LABELS = {
  [DishKind.Main]: 'Món chính',
  [DishKind.Vegetable]: 'Rau',
  [DishKind.Soup]: 'Canh',
} as const satisfies Record<DishKind, string>

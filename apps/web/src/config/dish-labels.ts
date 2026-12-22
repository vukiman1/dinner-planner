import { DishKind, DishStatus, DishTag } from '@dinner-planner/shared/dish'

export const GOOD_NEXT_DAY_LABEL = 'Để qua đêm vẫn ngon'

export const DISH_KIND_LABELS = {
  [DishKind.Main]: 'Món chính',
  [DishKind.Vegetable]: 'Rau',
  [DishKind.Soup]: 'Canh',
} as const satisfies Record<DishKind, string>

export const DISH_STATUS_LABELS = {
  [DishStatus.CanCook]: 'Nấu được',
  [DishStatus.WantToTry]: 'Muốn thử',
} as const satisfies Record<DishStatus, string>

export const DISH_TAG_LABELS = {
  [DishTag.Healthy]: 'Healthy',
  [DishTag.Oily]: 'Dầu mỡ',
  [DishTag.Vegetarian]: 'Chay',
  [DishTag.Quick]: 'Nấu nhanh',
} as const satisfies Record<DishTag, string>

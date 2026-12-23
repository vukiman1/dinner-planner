import type { Dish } from '@dinner-planner/shared/dish'
import { FanIcon, TimerIcon } from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import { usesAirFryer } from '@/lib/uses-air-fryer'

export enum DishCollectionKey {
  Quick = 'quick',
  AirFryer = 'air-fryer',
}

interface DishCollection {
  readonly icon: Icon
  readonly label: string
  readonly includes: (dish: Dish) => boolean
}

const QUICK_COOKING_MINUTES = 20

export const DISH_COLLECTIONS: Readonly<Record<DishCollectionKey, DishCollection>> = {
  [DishCollectionKey.Quick]: {
    icon: TimerIcon,
    label: `Nhanh ≤ ${QUICK_COOKING_MINUTES} phút`,
    includes: ({ cookingMinutes }) => cookingMinutes <= QUICK_COOKING_MINUTES,
  },
  [DishCollectionKey.AirFryer]: { icon: FanIcon, label: 'Nồi chiên', includes: usesAirFryer },
}

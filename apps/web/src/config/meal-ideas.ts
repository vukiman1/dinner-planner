import { LeafIcon } from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import { DISH_COLLECTIONS, DishCollectionKey } from '@/config/dish-collections'
import { ROUTE_PATHS } from '@/config/route-paths'
import { getCollectionUrl } from '@/lib/collection-url'

interface MealIdea {
  readonly icon: Icon
  readonly label: string
  readonly to: string
}

export const MEAL_IDEAS: readonly MealIdea[] = [
  { icon: LeafIcon, label: 'Đang có nguyên liệu?', to: ROUTE_PATHS.ingredients },
  {
    icon: DISH_COLLECTIONS[DishCollectionKey.Quick].icon,
    label: 'Muốn nấu thật nhanh?',
    to: getCollectionUrl(DishCollectionKey.Quick),
  },
  {
    icon: DISH_COLLECTIONS[DishCollectionKey.AirFryer].icon,
    label: 'Nấu bằng nồi chiên?',
    to: getCollectionUrl(DishCollectionKey.AirFryer),
  },
]

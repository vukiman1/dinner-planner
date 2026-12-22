import type { Dish, DishKind } from '@dinner-planner/shared/dish'
import { removeDiacritics } from '@/lib/remove-diacritics'

export interface DishFilter {
  readonly searchText: string
  readonly kind: DishKind | null
}

export const EMPTY_DISH_FILTER: DishFilter = { searchText: '', kind: null }

export function filterDishes(dishes: readonly Dish[], { searchText, kind }: DishFilter): Dish[] {
  const plainSearchText = removeDiacritics(searchText.trim())

  return dishes.filter(
    (dish) =>
      removeDiacritics(dish.name).includes(plainSearchText) &&
      (kind === null || dish.kind === kind),
  )
}

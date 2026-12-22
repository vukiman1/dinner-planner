import { DishStatus } from '@dinner-planner/shared/dish'
import type { Dish, DishKind, DishTag } from '@dinner-planner/shared/dish'

export interface DishFilter {
  readonly searchText: string
  readonly kind: DishKind | null
  readonly isFavoriteOnly: boolean
  readonly isWantToTryOnly: boolean
  readonly tags: readonly DishTag[]
}

export const EMPTY_DISH_FILTER: DishFilter = {
  searchText: '',
  kind: null,
  isFavoriteOnly: false,
  isWantToTryOnly: false,
  tags: [],
}

export function filterDishes(dishes: readonly Dish[], filter: DishFilter): Dish[] {
  const searchText = removeDiacritics(filter.searchText.trim())

  return dishes.filter(
    (dish) =>
      removeDiacritics(dish.name).includes(searchText) &&
      (filter.kind === null || dish.kind === filter.kind) &&
      (!filter.isFavoriteOnly || dish.isFavorite) &&
      (!filter.isWantToTryOnly || dish.status === DishStatus.WantToTry) &&
      filter.tags.every((tag) => dish.tags.includes(tag)),
  )
}

function removeDiacritics(text: string): string {
  return text
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replaceAll('đ', 'd')
}

import type { Dish } from '@dinner-planner/shared/dish'

export function findDishesByIds(dishes: readonly Dish[], ids: readonly string[]): Dish[] {
  return ids
    .map((id) => dishes.find((dish) => dish.id === id))
    .filter((dish) => dish !== undefined)
}

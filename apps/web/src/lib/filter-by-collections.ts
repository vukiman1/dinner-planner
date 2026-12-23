import type { Dish } from '@dinner-planner/shared/dish'
import { DISH_COLLECTIONS } from '@/config/dish-collections'
import type { DishCollectionKey } from '@/config/dish-collections'

export function filterByCollections(
  dishes: readonly Dish[],
  keys: readonly DishCollectionKey[],
): Dish[] {
  return dishes.filter((dish) => keys.every((key) => DISH_COLLECTIONS[key].includes(dish)))
}

import type { Dish } from '@dinner-planner/shared/dish'
import { normalizeIngredientName } from '@/lib/normalize-ingredient-name'
import { isPantryStaple } from '@/lib/pantry'

export interface DishMatch {
  readonly dish: Dish
  readonly missingNames: readonly string[]
}

export function matchDishesByIngredients(
  dishes: readonly Dish[],
  chosenNames: readonly string[],
): DishMatch[] {
  const chosenKeys = new Set(chosenNames.map(normalizeIngredientName))
  const isChosen = (name: string): boolean => chosenKeys.has(normalizeIngredientName(name))

  return dishes
    .filter(({ ingredients }) => ingredients.some(({ name }) => isChosen(name)))
    .map((dish) => ({
      dish,
      missingNames: dish.ingredients
        .map(({ name }) => name)
        .filter((name) => !isChosen(name) && !isPantryStaple(name)),
    }))
    .toSorted((first, second) => first.missingNames.length - second.missingNames.length)
}

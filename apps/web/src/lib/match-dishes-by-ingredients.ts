import type { Dish } from '@dinner-planner/shared/dish'
import { PANTRY_STAPLES } from '@/config/pantry-staples'
import { normalizeIngredientName } from '@/lib/normalize-ingredient-name'

const STAPLE_KEYS: ReadonlySet<string> = new Set(PANTRY_STAPLES.map(normalizeIngredientName))

export interface DishMatch {
  readonly dish: Dish
  readonly missingNames: readonly string[]
}

export function isPantryStaple(name: string): boolean {
  return STAPLE_KEYS.has(normalizeIngredientName(name))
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

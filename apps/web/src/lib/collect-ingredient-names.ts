import type { Dish } from '@dinner-planner/shared/dish'

export function collectIngredientNames(dishes: readonly Dish[]): string[] {
  const names = new Set(dishes.flatMap(({ ingredients }) => ingredients.map(({ name }) => name)))
  return [...names]
}

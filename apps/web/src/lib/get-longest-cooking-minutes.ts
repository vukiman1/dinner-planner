import type { Dish } from '@dinner-planner/shared/dish'

export function getLongestCookingMinutes(dishes: readonly Dish[]): number {
  return Math.max(...dishes.map(({ cookingMinutes }) => cookingMinutes))
}

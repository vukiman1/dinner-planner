import type { Dish } from '@dinner-planner/shared/dish'

export function sumCalories(dishes: readonly Dish[]): number | null {
  const calories = dishes.map(({ nutritionPerServing }) => nutritionPerServing?.calories)
  if (!calories.every((value) => value !== undefined)) return null
  return Math.round(calories.reduce((total, value) => total + value, 0))
}

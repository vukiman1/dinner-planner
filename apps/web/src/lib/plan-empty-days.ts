import type { Dish } from '@dinner-planner/shared/dish'
import type { MealPlanChange, PlannedMeal } from '@dinner-planner/shared/planned-meal'
import { suggestMeals } from '@/lib/suggest-meals'

interface EmptyDaysPlan {
  readonly emptyDates: readonly string[]
  readonly plannedMeals: readonly PlannedMeal[]
  readonly dishes: readonly Dish[]
  readonly seed: string
}

export function planEmptyDays({
  emptyDates,
  plannedMeals,
  dishes,
  seed,
}: EmptyDaysPlan): MealPlanChange[] {
  const plannedDishIds = new Set(plannedMeals.flatMap(({ dishIds }) => dishIds))
  const meals = suggestMeals(dishes, seed)
  if (meals.length === 0) return []

  const newMeals = meals.filter(({ main }) => !plannedDishIds.has(main.id))
  const repeatedMeals = meals.filter(({ main }) => plannedDishIds.has(main.id))
  const rankedMeals = [...newMeals, ...repeatedMeals]

  return emptyDates.map((date, index) => {
    const { main, sides } = rankedMeals[index % rankedMeals.length]
    return { date, dishIds: [main, ...sides].map(({ id }) => id) }
  })
}

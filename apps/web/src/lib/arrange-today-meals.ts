import type { Dish } from '@dinner-planner/shared/dish'
import { findDishesByIds } from '@/lib/find-dishes-by-ids'
import { suggestMeals } from '@/lib/suggest-meals'
import type { Meal } from '@/lib/suggest-meals'

const TOP_MEAL_COUNT = 3

export interface TodayMeals {
  readonly plannedDishes: readonly Dish[]
  readonly topMeals: readonly Meal[]
  readonly moreMeals: readonly Meal[]
}

export function arrangeTodayMeals(
  dishes: readonly Dish[],
  plannedDishIds: readonly string[],
  seed: string,
): TodayMeals {
  const plannedDishes = findDishesByIds(dishes, plannedDishIds)
  const meals = suggestMeals(dishes, seed).filter(({ main }) => !plannedDishes.includes(main))
  const topMealCount = plannedDishes.length > 0 ? 0 : TOP_MEAL_COUNT

  return {
    plannedDishes,
    topMeals: meals.slice(0, topMealCount),
    moreMeals: meals.slice(topMealCount),
  }
}

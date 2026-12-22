import { API_PATHS } from '@dinner-planner/shared/api-paths'
import { plannedMealSchema } from '@dinner-planner/shared/planned-meal'
import type { DateRange, MealPlanChange, PlannedMeal } from '@dinner-planner/shared/planned-meal'
import { getJson, putJson } from '@/api/http-client'

export function fetchPlannedMeals({ from, to }: DateRange): Promise<PlannedMeal[]> {
  const searchParams = new URLSearchParams({ from, to })
  return getJson(`${API_PATHS.plannedMeals}?${searchParams}`, plannedMealSchema.array())
}

export function changeMealPlan(changes: readonly MealPlanChange[]): Promise<void> {
  return putJson(API_PATHS.plannedMeals, changes)
}

import type { Dish } from '@dinner-planner/shared/dish'
import { fetchDishes } from '@/api/dish.api'
import { fetchPlannedMeals } from '@/api/planned-meal.api'
import { toIsoDate } from '@/lib/iso-date'

interface TodayData {
  readonly date: string
  readonly dishes: readonly Dish[]
  readonly plannedDishIds: readonly string[]
}

export async function loadToday(): Promise<TodayData> {
  const date = toIsoDate(new Date())
  const [dishes, [plannedMeal]] = await Promise.all([
    fetchDishes(),
    fetchPlannedMeals({ from: date, to: date }),
  ])
  return { date, dishes, plannedDishIds: plannedMeal?.dishIds ?? [] }
}

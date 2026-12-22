import type { Dish } from '@dinner-planner/shared/dish'
import type { PlannedMeal } from '@dinner-planner/shared/planned-meal'
import { redirect } from 'react-router-dom'
import type { LoaderFunctionArgs } from 'react-router-dom'
import { fetchDishes } from '@/api/dish.api'
import { fetchPlannedMeals } from '@/api/planned-meal.api'
import { ROUTE_PATHS } from '@/config/route-paths'
import { isIsoDate } from '@/lib/iso-date'

interface PlannedMealData {
  readonly dishes: readonly Dish[]
  readonly meal: PlannedMeal
}

export async function loadPlannedMeal({
  params: { date },
}: LoaderFunctionArgs): Promise<PlannedMealData> {
  if (!isIsoDate(date)) throw redirect(ROUTE_PATHS.week)

  const [dishes, [meal]] = await Promise.all([
    fetchDishes(),
    fetchPlannedMeals({ from: date, to: date }),
  ])
  if (!meal) throw redirect(ROUTE_PATHS.week)
  return { dishes, meal }
}

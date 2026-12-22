import type { Dish } from '@dinner-planner/shared/dish'
import type { PlannedMeal } from '@dinner-planner/shared/planned-meal'
import type { LoaderFunctionArgs } from 'react-router-dom'
import { fetchDishes } from '@/api/dish.api'
import { fetchPlannedMeals } from '@/api/planned-meal.api'
import { getWeekDates, isIsoDate, toIsoDate } from '@/lib/iso-date'

export const WEEK_PARAM = 'week'

interface WeekData {
  readonly weekDates: readonly string[]
  readonly dishes: readonly Dish[]
  readonly plannedMeals: readonly PlannedMeal[]
}

export async function loadWeek({ request }: LoaderFunctionArgs): Promise<WeekData> {
  const requestedDate = new URL(request.url).searchParams.get(WEEK_PARAM)
  const weekDates = getWeekDates(isIsoDate(requestedDate) ? requestedDate : toIsoDate(new Date()))
  const [from, to] = [weekDates[0], weekDates[weekDates.length - 1]]

  const [dishes, plannedMeals] = await Promise.all([fetchDishes(), fetchPlannedMeals({ from, to })])
  return { weekDates, dishes, plannedMeals }
}

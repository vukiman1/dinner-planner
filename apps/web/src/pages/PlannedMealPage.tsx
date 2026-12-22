import type { ReactElement } from 'react'
import { useLoaderData } from 'react-router-dom'
import { MealView } from '@/components/meal/MealView'
import { ROUTE_PATHS } from '@/config/route-paths'
import { useMealPlanChange } from '@/hooks/useMealPlanChange'
import { parseIsoDate } from '@/lib/iso-date'
import type { loadPlannedMeal } from '@/loaders/planned-meal.loader'

export function PlannedMealPage(): ReactElement {
  const {
    dishes,
    meal: { date, dishIds },
  } = useLoaderData<typeof loadPlannedMeal>()
  const { saveChanges } = useMealPlanChange()

  return (
    <MealView
      date={parseIsoDate(date)}
      dishIds={dishIds}
      allDishes={dishes}
      backFallbackPath={ROUTE_PATHS.week}
      onChangeDishes={(newDishIds) => void saveChanges([{ date, dishIds: [...newDishIds] }])}
    />
  )
}

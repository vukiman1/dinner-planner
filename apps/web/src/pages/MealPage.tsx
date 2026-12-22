import type { ReactElement } from 'react'
import { useLoaderData, useNavigate, useSearchParams } from 'react-router-dom'
import { MealView } from '@/components/meal/MealView'
import { ROUTE_PATHS } from '@/config/route-paths'
import { useToday } from '@/hooks/useToday'
import { getMealUrl, readMealDishIds } from '@/lib/meal-url'
import type { loadDishesForMeal } from '@/loaders/meal.loader'

export function MealPage(): ReactElement {
  const today = useToday()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const allDishes = useLoaderData<typeof loadDishesForMeal>()

  function showMeal(dishIds: readonly string[]): void {
    void navigate(getMealUrl(dishIds), { replace: true, preventScrollReset: true })
  }

  return (
    <MealView
      date={today}
      dishIds={readMealDishIds(searchParams)}
      allDishes={allDishes}
      backFallbackPath={ROUTE_PATHS.today}
      onChangeDishes={showMeal}
    />
  )
}

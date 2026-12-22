import type { Dish } from '@dinner-planner/shared/dish'
import { redirect } from 'react-router-dom'
import type { LoaderFunctionArgs } from 'react-router-dom'
import { fetchDishes } from '@/api/dish.api'
import { ROUTE_PATHS } from '@/config/route-paths'
import { readMealDishIds } from '@/lib/meal-url'

export async function loadMealDishes({ request }: LoaderFunctionArgs): Promise<Dish[]> {
  const dishes = await fetchDishes()
  const mealDishes = readMealDishIds(request.url)
    .map((id) => dishes.find((dish) => dish.id === id))
    .filter((dish) => dish !== undefined)

  if (mealDishes.length === 0) throw redirect(ROUTE_PATHS.today)
  return mealDishes
}

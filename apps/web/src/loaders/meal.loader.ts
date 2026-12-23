import type { Dish } from '@dinner-planner/shared/dish'
import { redirect } from 'react-router-dom'
import type { LoaderFunctionArgs } from 'react-router-dom'
import { getRecentDishes } from '@/api/dish.api'
import { ROUTE_PATHS } from '@/config/route-paths'
import { findDishesByIds } from '@/lib/find-dishes-by-ids'
import { readMealDishIds } from '@/lib/meal-url'

export async function loadDishesForMeal({ request }: LoaderFunctionArgs): Promise<Dish[]> {
  const dishes = await getRecentDishes()
  const mealDishIds = readMealDishIds(new URL(request.url).searchParams)

  if (findDishesByIds(dishes, mealDishIds).length === 0) throw redirect(ROUTE_PATHS.today)
  return dishes
}

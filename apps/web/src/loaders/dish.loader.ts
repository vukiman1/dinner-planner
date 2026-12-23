import type { Dish } from '@dinner-planner/shared/dish'
import { HttpStatus } from '@dinner-planner/shared/http-status'
import type { LoaderFunctionArgs } from 'react-router-dom'
import { getRecentDishes } from '@/api/dish.api'

export async function loadDish({ params }: LoaderFunctionArgs): Promise<Dish> {
  const dishes = await getRecentDishes()
  const dish = dishes.find(({ id }) => id === params.dishId)
  if (!dish) throw new Response(null, { status: HttpStatus.NotFound })
  return dish
}

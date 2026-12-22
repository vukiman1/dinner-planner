import type { Dish } from '@dinner-planner/shared/dish'
import { HttpStatus } from '@dinner-planner/shared/http-status'
import type { LoaderFunctionArgs } from 'react-router-dom'
import { fetchDish } from '@/api/dish.api'
import { ApiError } from '@/api/http-client'

export async function loadDish({ params }: LoaderFunctionArgs): Promise<Dish> {
  if (!params.dishId) throw new Error('Dish route is missing the dishId param')

  try {
    return await fetchDish(params.dishId)
  } catch (error) {
    if (error instanceof ApiError && error.status === HttpStatus.NotFound) {
      throw new Response(null, { status: HttpStatus.NotFound })
    }
    throw error
  }
}

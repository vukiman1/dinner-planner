import { ROUTE_PATHS } from '@/config/route-paths'

const DISH_PARAM = 'dish'

export function getMealUrl(dishIds: readonly string[]): string {
  const searchParams = new URLSearchParams(dishIds.map((id) => [DISH_PARAM, id]))
  return `${ROUTE_PATHS.meal}?${searchParams}`
}

export function readMealDishIds(searchParams: URLSearchParams): string[] {
  return searchParams.getAll(DISH_PARAM)
}

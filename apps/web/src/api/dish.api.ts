import { API_PATHS } from '@dinner-planner/shared/api-paths'
import { dishSchema } from '@dinner-planner/shared/dish'
import type { Dish, DishFavorite, NewDish } from '@dinner-planner/shared/dish'
import { getJson, requestJson } from '@/api/http-client'

const PHOTO_FILE_NAME = 'photo.jpg'

export function fetchDishes(): Promise<Dish[]> {
  return getJson(API_PATHS.dishes, dishSchema.array())
}

export function fetchDish(id: string): Promise<Dish> {
  return getJson(dishPath(id), dishSchema)
}

export function createDish(newDish: NewDish, photo: Blob | null): Promise<Dish> {
  const body = new FormData()
  body.set('dish', JSON.stringify(newDish))
  if (photo) body.set('photo', photo, PHOTO_FILE_NAME)
  return requestJson(API_PATHS.dishes, dishSchema, { method: 'POST', body })
}

export function updateDishFavorite(id: string, isFavorite: boolean): Promise<Dish> {
  return requestJson(`${dishPath(id)}/favorite`, dishSchema, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isFavorite } satisfies DishFavorite),
  })
}

function dishPath(id: string): string {
  return `${API_PATHS.dishes}/${encodeURIComponent(id)}`
}

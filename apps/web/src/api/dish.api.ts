import { API_PATHS } from '@dinner-planner/shared/api-paths'
import { dishSchema } from '@dinner-planner/shared/dish'
import type { Dish, NewDish } from '@dinner-planner/shared/dish'
import { getJson, requestJson, sendDelete } from '@/api/http-client'
import { rememberRequest } from '@/lib/remember-request'

const PHOTO_FILE_NAME = 'photo.jpg'
const DISHES_MAX_AGE_MS = 5 * 60 * 1000

const rememberedDishes = rememberRequest(
  () => getJson(API_PATHS.dishes, dishSchema.array()),
  DISHES_MAX_AGE_MS,
)

export function fetchDishes(): Promise<Dish[]> {
  return rememberedDishes.reload()
}

export function getRecentDishes(): Promise<Dish[]> {
  return rememberedDishes.load()
}

export async function createDish(newDish: NewDish, photo: Blob | null): Promise<Dish> {
  const body = new FormData()
  body.set('dish', JSON.stringify(newDish))
  if (photo) body.set('photo', photo, PHOTO_FILE_NAME)
  const dish = await requestJson(API_PATHS.dishes, dishSchema, { method: 'POST', body })
  rememberedDishes.forget()
  return dish
}

export async function deleteDish(id: string): Promise<void> {
  await sendDelete(`${API_PATHS.dishes}/${encodeURIComponent(id)}`)
  rememberedDishes.forget()
}

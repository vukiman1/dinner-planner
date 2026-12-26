import type { Dish } from '@dinner-planner/shared/dish'

export function preloadPhotos(dishes: readonly Dish[]): void {
  for (const { thumbnailUrl } of dishes) {
    if (thumbnailUrl) new Image().src = thumbnailUrl
  }
}

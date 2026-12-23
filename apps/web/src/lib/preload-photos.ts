import type { Dish } from '@dinner-planner/shared/dish'

export function preloadPhotos(dishes: readonly Dish[]): void {
  for (const { photoUrl } of dishes) {
    if (photoUrl) new Image().src = photoUrl
  }
}

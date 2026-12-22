import { DishKind, DishStatus } from '@dinner-planner/shared/dish'
import type { Dish } from '@dinner-planner/shared/dish'

export function createDish(changes: Partial<Dish>): Dish {
  return {
    id: crypto.randomUUID(),
    name: 'Món',
    kind: DishKind.Main,
    status: DishStatus.CanCook,
    tags: [],
    photoUrl: null,
    cookingMinutes: 40,
    servings: 2,
    isFavorite: false,
    isGoodNextDay: true,
    ingredients: [],
    steps: [],
    nutritionPerServing: null,
    ...changes,
  }
}

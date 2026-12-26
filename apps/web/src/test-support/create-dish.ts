import { DishKind } from '@dinner-planner/shared/dish'
import type { Dish } from '@dinner-planner/shared/dish'

export function createDish(changes: Partial<Dish>): Dish {
  return {
    id: crypto.randomUUID(),
    name: 'Món',
    kind: DishKind.Main,
    photoUrl: null,
    thumbnailUrl: null,
    cookingMinutes: 40,
    ingredients: [],
    steps: [],
    nutritionPerServing: null,
    ...changes,
  }
}

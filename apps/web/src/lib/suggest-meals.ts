import { DishKind, DishStatus } from '@dinner-planner/shared/dish'
import type { Dish } from '@dinner-planner/shared/dish'
import { seededShuffle } from '@/lib/seeded-shuffle'

export interface Meal {
  readonly main: Dish
  readonly sides: readonly Dish[]
  readonly cookingMinutes: number
}

export function suggestMeals(dishes: readonly Dish[], seed: string): Meal[] {
  const cookableDishes = seededShuffle(
    dishes.filter(({ status }) => status === DishStatus.CanCook),
    seed,
  )
  const mains = cookableDishes.filter(({ kind }) => kind === DishKind.Main)
  const sides = cookableDishes.filter(({ kind }) => kind !== DishKind.Main)

  return mains.map((main, index) => {
    const mealSides = sides.length === 0 ? [] : [sides[index % sides.length]]
    return { main, sides: mealSides, cookingMinutes: getLongestCookingMinutes([main, ...mealSides]) }
  })
}

function getLongestCookingMinutes(dishes: readonly Dish[]): number {
  return Math.max(...dishes.map(({ cookingMinutes }) => cookingMinutes))
}

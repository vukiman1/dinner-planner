import { DishKind } from '@dinner-planner/shared/dish'
import type { Dish } from '@dinner-planner/shared/dish'
import { alternatePreferred } from '@/lib/alternate-preferred'
import { seededShuffle } from '@/lib/seeded-shuffle'
import { usesAirFryer } from '@/lib/uses-air-fryer'

export interface Meal {
  readonly main: Dish
  readonly sides: readonly Dish[]
}

export function suggestMeals(dishes: readonly Dish[], seed: string): Meal[] {
  const shuffledDishes = seededShuffle(dishes, seed)
  const shuffledMains = shuffledDishes.filter(({ kind }) => kind === DishKind.Main)
  const mains = alternatePreferred(shuffledMains, usesAirFryer)
  const sides = shuffledDishes.filter(({ kind }) => kind !== DishKind.Main)

  return mains.map((main, index) => {
    const mealSides = sides.length === 0 ? [] : [sides[index % sides.length]]
    return { main, sides: mealSides }
  })
}

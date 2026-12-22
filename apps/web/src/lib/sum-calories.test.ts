import type { NutritionPerServing } from '@dinner-planner/shared/dish'
import { expect, it } from 'vitest'
import { sumCalories } from '@/lib/sum-calories'
import { createDish } from '@/test-support/create-dish'

function createNutrition(calories: number): NutritionPerServing {
  return { calories, proteinGrams: null, fiberGrams: null, isOutdated: false }
}

const CHICKEN = createDish({ nutritionPerServing: createNutrition(420.4) })
const SPINACH = createDish({ nutritionPerServing: createNutrition(90) })

it('adds up the calories of every dish', () => {
  expect(sumCalories([CHICKEN, SPINACH])).toBe(510)
})

it('gives no total when a dish has no calories', () => {
  expect(sumCalories([CHICKEN, createDish({ nutritionPerServing: null })])).toBeNull()
})

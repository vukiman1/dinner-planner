import type { Dish } from '@dinner-planner/shared/dish'
import { expect, it } from 'vitest'
import { collectIngredientNames } from '@/lib/collect-ingredient-names'
import { createDish } from '@/test-support/create-dish'

function createDishWith(...names: readonly string[]): Dish {
  return createDish({ ingredients: names.map((name) => ({ name, quantity: null, unit: null })) })
}

it('lists each ingredient once, the most used first', () => {
  const dishes = [createDishWith('Lá lốt', 'Thịt băm'), createDishWith('Trứng', 'Thịt băm')]

  expect(collectIngredientNames(dishes)).toEqual(['Thịt băm', 'Lá lốt', 'Trứng'])
})

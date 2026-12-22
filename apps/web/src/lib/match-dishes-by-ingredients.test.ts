import type { DishIngredient } from '@dinner-planner/shared/dish'
import { expect, it } from 'vitest'
import { matchDishesByIngredients } from '@/lib/match-dishes-by-ingredients'
import { createDish } from '@/test-support/create-dish'

function toIngredients(...names: readonly string[]): DishIngredient[] {
  return names.map((name) => ({ name, quantity: null, unit: null }))
}

const TOFU = createDish({ ingredients: toIngredients('Đậu hũ', 'Thịt băm', 'Cà chua') })
const EGGS = createDish({ ingredients: toIngredients('Trứng', 'Cà chua', 'Nước mắm') })

it('puts dishes with the fewest missing ingredients first', () => {
  expect(matchDishesByIngredients([TOFU, EGGS], ['cà chua'])).toEqual([
    { dish: EGGS, missingNames: ['Trứng'] },
    { dish: TOFU, missingNames: ['Đậu hũ', 'Thịt băm'] },
  ])
})

it('does not count pantry staples as missing', () => {
  expect(matchDishesByIngredients([EGGS], ['Trứng', 'Cà chua'])).toEqual([
    { dish: EGGS, missingNames: [] },
  ])
})

it('leaves out dishes that use none of the chosen ingredients', () => {
  expect(matchDishesByIngredients([TOFU, EGGS], ['Nấm'])).toEqual([])
})

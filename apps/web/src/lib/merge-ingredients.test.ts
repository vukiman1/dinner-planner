import { expect, it } from 'vitest'
import { mergeIngredients } from '@/lib/merge-ingredients'

it('adds up the same ingredient measured in the same unit', () => {
  const result = mergeIngredients([
    { name: 'Tỏi', quantity: 3, unit: 'tép' },
    { name: 'Gừng', quantity: 1, unit: 'củ' },
    { name: 'tỏi', quantity: 2, unit: 'tép' },
  ])
  expect(result).toEqual([
    { name: 'Tỏi', quantity: 5, unit: 'tép' },
    { name: 'Gừng', quantity: 1, unit: 'củ' },
  ])
})

it('keeps the same ingredient apart when the units differ', () => {
  const ingredients = [
    { name: 'Gừng', quantity: 1, unit: 'củ' },
    { name: 'Gừng', quantity: 2, unit: 'lát' },
  ]
  expect(mergeIngredients(ingredients)).toEqual(ingredients)
})

it('lists an ingredient without a quantity once', () => {
  const oil = { name: 'Dầu ăn', quantity: null, unit: null }
  expect(mergeIngredients([oil, oil])).toEqual([oil])
})

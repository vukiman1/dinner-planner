import { expect, it } from 'vitest'
import { mergeIngredients } from '@/lib/merge-ingredients'

it('adds up the same ingredient measured in the same unit', () => {
  const result = mergeIngredients([
    { name: 'Tỏi', quantity: 3, unit: 'tép' },
    { name: 'Gừng', quantity: 1, unit: 'củ' },
    { name: 'tỏi', quantity: 2, unit: 'tép' },
  ])
  expect(result).toEqual([
    { name: 'Tỏi', amounts: [{ quantity: 5, unit: 'tép' }] },
    { name: 'Gừng', amounts: [{ quantity: 1, unit: 'củ' }] },
  ])
})

it('lists an ingredient once with every amount when the units differ', () => {
  const result = mergeIngredients([
    { name: 'Nước mắm', quantity: 1, unit: 'thìa canh' },
    { name: 'Nước mắm', quantity: 1, unit: 'thìa cà phê' },
    { name: 'Nước mắm', quantity: 2, unit: 'thìa canh' },
  ])
  expect(result).toEqual([
    {
      name: 'Nước mắm',
      amounts: [
        { quantity: 3, unit: 'thìa canh' },
        { quantity: 1, unit: 'thìa cà phê' },
      ],
    },
  ])
})

it('lists an ingredient without a quantity once', () => {
  const oil = { name: 'Dầu ăn', quantity: null, unit: null }
  expect(mergeIngredients([oil, oil])).toEqual([
    { name: 'Dầu ăn', amounts: [{ quantity: null, unit: null }] },
  ])
})

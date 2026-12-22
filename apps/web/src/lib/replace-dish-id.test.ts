import { expect, it } from 'vitest'
import { replaceDishId } from '@/lib/replace-dish-id'

it('puts the new dish where the replaced one was', () => {
  expect(replaceDishId(['chicken', 'spinach', 'soup'], 'spinach', 'cabbage')).toEqual([
    'chicken',
    'cabbage',
    'soup',
  ])
})

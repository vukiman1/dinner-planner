import { expect, it } from 'vitest'
import { getLongestCookingMinutes } from '@/lib/get-longest-cooking-minutes'
import { createDish } from '@/test-support/create-dish'

it('uses the dish that takes the longest', () => {
  const dishes = [createDish({ cookingMinutes: 40 }), createDish({ cookingMinutes: 90 })]
  expect(getLongestCookingMinutes(dishes)).toBe(90)
})

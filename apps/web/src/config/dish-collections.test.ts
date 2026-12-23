import { expect, it } from 'vitest'
import { DISH_COLLECTIONS, DishCollectionKey } from '@/config/dish-collections'
import { createDish } from '@/test-support/create-dish'

it.each([
  [20, true],
  [21, false],
])('counts a dish of %i minutes as quick: %s', (cookingMinutes, isQuick) => {
  const { includes } = DISH_COLLECTIONS[DishCollectionKey.Quick]
  expect(includes(createDish({ cookingMinutes }))).toBe(isQuick)
})

import { expect, it } from 'vitest'
import { DishCollectionKey } from '@/config/dish-collections'
import { filterByCollections } from '@/lib/filter-by-collections'
import { createDish } from '@/test-support/create-dish'

const AIR_FRYER_STEPS = ['Nướng trong nồi chiên.']
const OKRA = createDish({ id: 'okra', cookingMinutes: 12, steps: AIR_FRYER_STEPS })
const RIBS = createDish({ id: 'ribs', cookingMinutes: 45, steps: AIR_FRYER_STEPS })
const OMELETTE = createDish({ id: 'omelette', cookingMinutes: 10 })
const DISHES = [OKRA, RIBS, OMELETTE]

it('keeps every dish when no collection is chosen', () => {
  expect(filterByCollections(DISHES, [])).toEqual(DISHES)
})

it('keeps only dishes that belong to all chosen collections', () => {
  const keys = [DishCollectionKey.Quick, DishCollectionKey.AirFryer]
  expect(filterByCollections(DISHES, keys)).toEqual([OKRA])
})

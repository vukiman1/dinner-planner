import { expect, it } from 'vitest'
import { findDishesByIds } from '@/lib/find-dishes-by-ids'
import { createDish } from '@/test-support/create-dish'

const CHICKEN = createDish({ name: 'Gà kho gừng' })
const SPINACH = createDish({ name: 'Rau muống xào' })

it('returns the dishes in the order of the ids', () => {
  expect(findDishesByIds([CHICKEN, SPINACH], [SPINACH.id, CHICKEN.id])).toEqual([SPINACH, CHICKEN])
})

it('leaves out ids whose dish no longer exists', () => {
  expect(findDishesByIds([CHICKEN], ['deleted-dish', CHICKEN.id])).toEqual([CHICKEN])
})

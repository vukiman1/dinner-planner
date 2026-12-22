import { DishKind } from '@dinner-planner/shared/dish'
import { expect, it } from 'vitest'
import { arrangeTodayMeals } from '@/lib/arrange-today-meals'
import { createDish } from '@/test-support/create-dish'

const SEED = '2026-12-22'
const MAINS = Array.from({ length: 5 }, (_, index) => createDish({ id: `main-${index}` }))
const SOUP = createDish({ id: 'soup', kind: DishKind.Soup })
const DISHES = [...MAINS, SOUP]

it('features three suggestions when nothing is planned', () => {
  const { plannedDishes, topMeals, moreMeals } = arrangeTodayMeals(DISHES, [], SEED)

  expect(plannedDishes).toEqual([])
  expect(topMeals).toHaveLength(3)
  expect(moreMeals).toHaveLength(2)
})

it('puts the planned meal in place of the featured suggestions', () => {
  const { plannedDishes, topMeals } = arrangeTodayMeals(DISHES, [MAINS[0].id, SOUP.id], SEED)

  expect(plannedDishes).toEqual([MAINS[0], SOUP])
  expect(topMeals).toEqual([])
})

it('does not suggest the main dish that is already planned', () => {
  const { moreMeals } = arrangeTodayMeals(DISHES, [MAINS[0].id], SEED)

  expect(moreMeals.map(({ main }) => main.id).toSorted()).toEqual(
    MAINS.slice(1).map(({ id }) => id),
  )
})

it('features suggestions when the planned dishes no longer exist', () => {
  const { plannedDishes, topMeals } = arrangeTodayMeals(DISHES, ['deleted-dish'], SEED)

  expect(plannedDishes).toEqual([])
  expect(topMeals).toHaveLength(3)
})

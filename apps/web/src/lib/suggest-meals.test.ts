import { DishKind, DishStatus } from '@dinner-planner/shared/dish'
import { expect, it } from 'vitest'
import { suggestMeals } from '@/lib/suggest-meals'
import { createDish } from '@/test-support/create-dish'

const SEED = '2026-12-22'

const MAINS = Array.from({ length: 8 }, (_, index) =>
  createDish({ id: `main-${index}`, name: `Món chính ${index}` }),
)
const SPINACH = createDish({ id: 'spinach', kind: DishKind.Vegetable, cookingMinutes: 10 })
const SOUP = createDish({ id: 'soup', kind: DishKind.Soup, cookingMinutes: 90 })

function getMainIds(seed: string): string[] {
  return suggestMeals(MAINS, seed).map(({ main }) => main.id)
}

it('suggests every main dish once', () => {
  expect(getMainIds(SEED).toSorted()).toEqual(MAINS.map(({ id }) => id))
})

it('keeps the same order for the same seed', () => {
  expect(getMainIds(SEED)).toEqual(getMainIds(SEED))
})

it('changes the order for another seed', () => {
  expect(getMainIds(`${SEED}:1`)).not.toEqual(getMainIds(SEED))
})

it('rotates the side dishes across meals', () => {
  const sideIds = suggestMeals([...MAINS, SPINACH, SOUP], SEED).map(({ sides }) => sides[0]?.id)
  expect(new Set(sideIds)).toEqual(new Set([SPINACH.id, SOUP.id]))
})

it('suggests a main dish alone when there is no side dish', () => {
  expect(suggestMeals([MAINS[0]], SEED)[0].sides).toEqual([])
})

it('uses the longest cooking time in the meal', () => {
  expect(suggestMeals([MAINS[0], SOUP], SEED)[0].cookingMinutes).toBe(SOUP.cookingMinutes)
})

it('leaves out dishes the cook only wants to try', () => {
  const untriedDish = createDish({ status: DishStatus.WantToTry })
  expect(suggestMeals([untriedDish], SEED)).toEqual([])
})

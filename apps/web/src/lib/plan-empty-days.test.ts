import { DishKind } from '@dinner-planner/shared/dish'
import { expect, it } from 'vitest'
import { planEmptyDays } from '@/lib/plan-empty-days'
import { createDish } from '@/test-support/create-dish'

const SEED = 'seed'
const CHICKEN = createDish({ name: 'Gà kho gừng' })
const TOFU = createDish({ name: 'Đậu hũ sốt cà' })
const SOUP = createDish({ name: 'Canh cải', kind: DishKind.Soup })
const CHICKEN_MONDAY = { date: '2026-12-21', dishIds: [CHICKEN.id] }

it('picks a main dish that is not planned yet, with a side dish', () => {
  const plan = planEmptyDays({
    emptyDates: ['2026-12-22'],
    plannedMeals: [CHICKEN_MONDAY],
    dishes: [CHICKEN, TOFU, SOUP],
    seed: SEED,
  })

  expect(plan).toEqual([{ date: '2026-12-22', dishIds: [TOFU.id, SOUP.id] }])
})

it('repeats main dishes when there are more empty days than dishes', () => {
  const plan = planEmptyDays({
    emptyDates: ['2026-12-22', '2026-12-23', '2026-12-24'],
    plannedMeals: [CHICKEN_MONDAY],
    dishes: [CHICKEN, TOFU],
    seed: SEED,
  })

  expect(plan.map(({ dishIds }) => dishIds)).toEqual([[TOFU.id], [CHICKEN.id], [TOFU.id]])
})

it('plans nothing without a main dish', () => {
  const plan = planEmptyDays({
    emptyDates: ['2026-12-22'],
    plannedMeals: [],
    dishes: [SOUP],
    seed: SEED,
  })

  expect(plan).toEqual([])
})

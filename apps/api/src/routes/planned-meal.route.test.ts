import { DishKind, DishStatus } from '@dinner-planner/shared/dish'
import type { NewDish } from '@dinner-planner/shared/dish'
import type { MealPlanChange, PlannedMeal } from '@dinner-planner/shared/planned-meal'
import type { Express } from 'express'
import request from 'supertest'
import type { Test } from 'supertest'
import { expect, it } from 'vitest'
import { createTestApp } from '../test-support/create-test-app'

const MONDAY = '2026-12-21'
const TUESDAY = '2026-12-22'
const NEXT_MONDAY = '2026-12-28'
const UNKNOWN_DISH_ID = '2c1f3c39-6d8f-4c8c-9a53-0a6f3a1f5d11'

const DISH: NewDish = {
  name: 'Canh cải',
  kind: DishKind.Soup,
  status: DishStatus.CanCook,
  tags: [],
  cookingMinutes: 15,
  servings: 2,
  isGoodNextDay: false,
  ingredients: [],
  steps: [],
  nutritionPerServing: null,
}

async function createDishId(app: Express): Promise<string> {
  const response = await request(app).post('/api/dishes').field('dish', JSON.stringify(DISH))
  return response.body.id
}

function changePlan(app: Express, changes: readonly MealPlanChange[]): Test {
  return request(app).put('/api/planned-meals').send(changes)
}

async function listWeek(app: Express): Promise<PlannedMeal[]> {
  const response = await request(app).get(`/api/planned-meals?from=${MONDAY}&to=2026-12-27`)
  return response.body
}

it('returns the meals planned in the requested days with dishes in order', async () => {
  const app = createTestApp()
  const [first, second] = [await createDishId(app), await createDishId(app)]

  const response = await changePlan(app, [
    { date: TUESDAY, dishIds: [second, first] },
    { date: MONDAY, dishIds: [first] },
    { date: NEXT_MONDAY, dishIds: [first] },
  ])

  expect(response.status).toBe(204)
  expect(await listWeek(app)).toEqual([
    { date: MONDAY, dishIds: [first] },
    { date: TUESDAY, dishIds: [second, first] },
  ])
})

it('replaces the meal of a day that is already planned', async () => {
  const app = createTestApp()
  const [first, second] = [await createDishId(app), await createDishId(app)]
  await changePlan(app, [{ date: MONDAY, dishIds: [first] }])

  await changePlan(app, [{ date: MONDAY, dishIds: [second] }])

  expect(await listWeek(app)).toEqual([{ date: MONDAY, dishIds: [second] }])
})

it('clears a day when no dish is left', async () => {
  const app = createTestApp()
  await changePlan(app, [{ date: MONDAY, dishIds: [await createDishId(app)] }])

  await changePlan(app, [{ date: MONDAY, dishIds: [] }])

  expect(await listWeek(app)).toEqual([])
})

it('changes nothing when one of the dishes does not exist', async () => {
  const app = createTestApp()

  const response = await changePlan(app, [
    { date: MONDAY, dishIds: [await createDishId(app)] },
    { date: TUESDAY, dishIds: [UNKNOWN_DISH_ID] },
  ])

  expect(response.status).toBe(404)
  expect(await listWeek(app)).toEqual([])
})

it('rejects a request without a valid date range', async () => {
  const response = await request(createTestApp()).get('/api/planned-meals?from=hom-nay')

  expect(response.status).toBe(400)
})

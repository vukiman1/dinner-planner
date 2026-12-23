import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { DishKind } from '@dinner-planner/shared/dish'
import type { Dish, NewDish } from '@dinner-planner/shared/dish'
import type { Express } from 'express'
import request from 'supertest'
import { expect, it } from 'vitest'
import { createTestApp } from '../test-support/create-test-app'
import { createTemporaryDirectory } from '../test-support/temporary-directory'

const ADMIN_TOKEN = 'test-admin-token'
const AUTHORIZATION = `Bearer ${ADMIN_TOKEN}`
const OLD_PHOTO = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x01])
const NEW_PHOTO = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x02])
const UNKNOWN_DISH_PATH = '/api/dishes/2c1f3c39-6d8f-4c8c-9a53-0a6f3a1f5d11'
const MEAL_DATE = '2026-12-27'

const SQUASH_SOUP: NewDish = {
  name: 'Canh bí',
  kind: DishKind.Soup,
  cookingMinutes: 20,
  ingredients: [
    { name: 'Bí đao', quantity: 300, unit: 'g' },
    { name: 'Tôm khô', quantity: 20, unit: 'g' },
  ],
  steps: ['Gọt bí', 'Nấu canh', 'Nêm vừa ăn'],
  nutritionPerServing: { calories: 80, proteinGrams: 5, fiberGrams: 2, isOutdated: false },
}

const PORK_SQUASH_SOUP: NewDish = {
  ...SQUASH_SOUP,
  name: 'Canh bí thịt băm',
  ingredients: [{ name: 'Thịt băm', quantity: 100, unit: 'g' }],
  steps: ['Nấu canh'],
  nutritionPerServing: null,
}

async function createSoup(app: Express): Promise<Dish> {
  const response = await request(app)
    .post('/api/dishes')
    .field('dish', JSON.stringify(SQUASH_SOUP))
    .attach('photo', OLD_PHOTO, 'soup.jpg')
  return response.body
}

it('replaces the content of a dish and keeps its photo', async () => {
  const app = createTestApp({ adminToken: ADMIN_TOKEN })
  const { id, photoUrl } = await createSoup(app)

  const updated = await request(app)
    .put(`/api/dishes/${id}`)
    .set('Authorization', AUTHORIZATION)
    .field('dish', JSON.stringify(PORK_SQUASH_SOUP))
  const fetched = await request(app).get(`/api/dishes/${id}`)

  expect(updated.status).toBe(200)
  expect(fetched.body).toEqual({ ...PORK_SQUASH_SOUP, id, photoUrl })
})

it('replaces the photo of a dish and removes the old one', async () => {
  const dataDirectory = createTemporaryDirectory()
  const app = createTestApp({ dataDirectory, adminToken: ADMIN_TOKEN })
  const { id } = await createSoup(app)

  const updated = await request(app)
    .put(`/api/dishes/${id}`)
    .set('Authorization', AUTHORIZATION)
    .field('dish', JSON.stringify(SQUASH_SOUP))
    .attach('photo', NEW_PHOTO, 'soup.jpg')
  const photo = await request(app).get(updated.body.photoUrl)

  expect(photo.body).toEqual(NEW_PHOTO)
  expect(readdirSync(join(dataDirectory, 'photos'))).toHaveLength(1)
})

it('deletes a dish with its photo and takes it off the plan', async () => {
  const dataDirectory = createTemporaryDirectory()
  const app = createTestApp({ dataDirectory, adminToken: ADMIN_TOKEN })
  const { id } = await createSoup(app)
  await request(app)
    .put('/api/planned-meals')
    .send([{ date: MEAL_DATE, dishIds: [id] }])
    .expect(204)

  const deleted = await request(app)
    .delete(`/api/dishes/${id}`)
    .set('Authorization', AUTHORIZATION)
  const dishes = await request(app).get('/api/dishes')
  const plan = await request(app).get(`/api/planned-meals?from=${MEAL_DATE}&to=${MEAL_DATE}`)

  expect(deleted.status).toBe(204)
  expect(dishes.body).toEqual([])
  expect(plan.body).toEqual([])
  expect(readdirSync(join(dataDirectory, 'photos'))).toEqual([])
})

it.each([
  ['no token is sent', ADMIN_TOKEN, ''],
  ['the token is wrong', ADMIN_TOKEN, 'Bearer wrong'],
  ['the server has no token', null, 'Bearer null'],
])('refuses to change or delete a dish when %s', async (_case, adminToken, authorization) => {
  const app = createTestApp({ adminToken })
  const { id } = await createSoup(app)

  const updated = await request(app)
    .put(`/api/dishes/${id}`)
    .set('Authorization', authorization)
    .field('dish', JSON.stringify(PORK_SQUASH_SOUP))
  const deleted = await request(app)
    .delete(`/api/dishes/${id}`)
    .set('Authorization', authorization)
  const fetched = await request(app).get(`/api/dishes/${id}`)

  expect(updated.status).toBe(401)
  expect(deleted.status).toBe(401)
  expect(fetched.body.name).toBe(SQUASH_SOUP.name)
})

it('reports a missing dish when changing or deleting it', async () => {
  const app = createTestApp({ adminToken: ADMIN_TOKEN })

  const updated = await request(app)
    .put(UNKNOWN_DISH_PATH)
    .set('Authorization', AUTHORIZATION)
    .field('dish', JSON.stringify(SQUASH_SOUP))
  const deleted = await request(app).delete(UNKNOWN_DISH_PATH).set('Authorization', AUTHORIZATION)

  expect(updated.status).toBe(404)
  expect(deleted.status).toBe(404)
})

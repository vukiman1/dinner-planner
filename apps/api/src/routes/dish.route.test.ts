import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { dishSchema, DishKind, DishStatus, DishTag } from '@dinner-planner/shared/dish'
import type { NewDish } from '@dinner-planner/shared/dish'
import type { Express } from 'express'
import request from 'supertest'
import type { Test } from 'supertest'
import { expect, it } from 'vitest'
import { createTestApp } from '../test-support/create-test-app'
import { createTemporaryDirectory } from '../test-support/temporary-directory'

const JPEG_PHOTO = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x01, 0x02])
const UNKNOWN_DISH_ID = '2c1f3c39-6d8f-4c8c-9a53-0a6f3a1f5d11'

const GINGER_CHICKEN: NewDish = {
  name: 'Gà kho gừng',
  kind: DishKind.Main,
  status: DishStatus.CanCook,
  tags: [DishTag.Healthy],
  cookingMinutes: 40,
  servings: 2,
  isGoodNextDay: true,
  ingredients: [
    { name: 'Thịt gà', quantity: 400, unit: 'g' },
    { name: 'Gừng', quantity: null, unit: null },
  ],
  steps: ['Ướp gà', 'Kho nhỏ lửa'],
  nutritionPerServing: { calories: 420, proteinGrams: null, fiberGrams: null, isOutdated: false },
}

function postDish(app: Express, dish: unknown): Test {
  return request(app).post('/api/dishes').field('dish', JSON.stringify(dish))
}

it('returns a created dish with its ingredients and steps in order', async () => {
  const app = createTestApp()

  const created = await postDish(app, GINGER_CHICKEN)
  const fetched = await request(app).get(`/api/dishes/${created.body.id}`)

  expect(created.status).toBe(201)
  expect(dishSchema.parse(fetched.body)).toEqual({
    ...GINGER_CHICKEN,
    id: created.body.id,
    photoUrl: null,
    isFavorite: false,
  })
})

it('keeps dishes after the API restarts', async () => {
  const dataDirectory = createTemporaryDirectory()
  await postDish(createTestApp({ dataDirectory }), GINGER_CHICKEN)

  const response = await request(createTestApp({ dataDirectory })).get('/api/dishes')

  expect(response.body).toHaveLength(1)
})

it('serves the photo uploaded with a dish', async () => {
  const app = createTestApp()

  const created = await postDish(app, GINGER_CHICKEN).attach('photo', JPEG_PHOTO, 'chicken.jpg')
  const photo = await request(app).get(created.body.photoUrl)

  expect(photo.status).toBe(200)
  expect(photo.headers['content-type']).toBe('image/jpeg')
  expect(photo.body).toEqual(JPEG_PHOTO)
})

it('rejects a photo that is not a JPEG and saves nothing', async () => {
  const dataDirectory = createTemporaryDirectory()
  const app = createTestApp({ dataDirectory })

  const response = await postDish(app, GINGER_CHICKEN).attach(
    'photo',
    Buffer.from('<script>'),
    'fake.jpg',
  )
  const dishes = await request(app).get('/api/dishes')

  expect(response.status).toBe(415)
  expect(dishes.body).toEqual([])
  expect(readdirSync(join(dataDirectory, 'photos'))).toEqual([])
})

it('rejects a photo above the size limit', async () => {
  const oversizedPhoto = Buffer.concat([JPEG_PHOTO, Buffer.alloc(5 * 1024 * 1024)])

  const response = await postDish(createTestApp(), GINGER_CHICKEN).attach(
    'photo',
    oversizedPhoto,
    'large.jpg',
  )

  expect(response.status).toBe(413)
})

it.each([
  ['a blank name', JSON.stringify({ ...GINGER_CHICKEN, name: '  ' })],
  ['malformed JSON', '{'],
])('rejects a dish with %s', async (_case, dishField) => {
  const response = await request(createTestApp()).post('/api/dishes').field('dish', dishField)

  expect(response.status).toBe(400)
})

it('tags a dish as quick when it takes at most 30 minutes', async () => {
  const response = await postDish(createTestApp(), { ...GINGER_CHICKEN, cookingMinutes: 30 })

  expect(response.body.tags).toContain(DishTag.Quick)
})

it('drops the quick tag when a dish takes longer than 30 minutes', async () => {
  const response = await postDish(createTestApp(), {
    ...GINGER_CHICKEN,
    cookingMinutes: 31,
    tags: [DishTag.Quick],
  })

  expect(response.body.tags).toEqual([])
})

it('reuses an ingredient whose name differs only by letter case', async () => {
  const app = createTestApp()
  const tofu = { name: 'Đậu hũ', quantity: 1, unit: 'miếng' }
  await postDish(app, { ...GINGER_CHICKEN, ingredients: [tofu] })

  const response = await postDish(app, {
    ...GINGER_CHICKEN,
    ingredients: [{ ...tofu, name: 'đậu hũ' }],
  })

  expect(response.body.ingredients[0].name).toBe('Đậu hũ')
})

it('remembers whether a dish is a favorite', async () => {
  const app = createTestApp()
  const { body: dish } = await postDish(app, GINGER_CHICKEN)

  await request(app).put(`/api/dishes/${dish.id}/favorite`).send({ isFavorite: true })
  const response = await request(app).get(`/api/dishes/${dish.id}`)

  expect(response.body.isFavorite).toBe(true)
})

it('reports a missing dish', async () => {
  const app = createTestApp()

  const fetched = await request(app).get(`/api/dishes/${UNKNOWN_DISH_ID}`)
  const favorited = await request(app)
    .put(`/api/dishes/${UNKNOWN_DISH_ID}/favorite`)
    .send({ isFavorite: true })

  expect([fetched.status, favorited.status]).toEqual([404, 404])
})

it.each([UNKNOWN_DISH_ID + '.jpg', '..%2Fdinner-planner.db'])(
  'reports a missing photo for %s',
  async (fileName) => {
    const response = await request(createTestApp()).get(`/api/photos/${fileName}`)

    expect(response.status).toBe(404)
  },
)

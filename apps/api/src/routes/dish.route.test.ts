import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { dishSchema, DishKind } from '@dinner-planner/shared/dish'
import type { NewDish } from '@dinner-planner/shared/dish'
import type { Express } from 'express'
import sharp from 'sharp'
import request from 'supertest'
import type { Test } from 'supertest'
import { expect, it, vi } from 'vitest'
import { LocalPhotoStorage } from '../storage/local-photo-storage'
import { createTestApp } from '../test-support/create-test-app'
import { createTemporaryDirectory } from '../test-support/temporary-directory'

const JPEG_PHOTO = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x01, 0x02])
const UNKNOWN_DISH_ID = '2c1f3c39-6d8f-4c8c-9a53-0a6f3a1f5d11'

const GINGER_CHICKEN: NewDish = {
  name: 'Gà kho gừng',
  kind: DishKind.Main,
  cookingMinutes: 40,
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

function createLargePhoto(): Promise<Buffer> {
  return sharp({ create: { width: 1280, height: 960, channels: 3, background: 'orange' } })
    .jpeg()
    .toBuffer()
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
    thumbnailUrl: null,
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

it('stores a small version of the photo and removes it with the dish', async () => {
  const dataDirectory = createTemporaryDirectory()
  const photosDirectory = join(dataDirectory, 'photos')
  const app = createTestApp({ dataDirectory })

  const created = await postDish(app, GINGER_CHICKEN).attach(
    'photo',
    await createLargePhoto(),
    'chicken.jpg',
  )
  const thumbnail = await request(app).get(created.body.thumbnailUrl)
  const storedThumbnail = await request(app).get(created.body.thumbnailUrl)

  expect(thumbnail.status).toBe(200)
  expect(thumbnail.headers['content-type']).toBe('image/webp')
  expect(await sharp(thumbnail.body).metadata()).toMatchObject({ width: 480, height: 360 })
  expect(storedThumbnail.body).toEqual(thumbnail.body)
  expect(readdirSync(photosDirectory)).toHaveLength(2)

  await request(app).delete(`/api/dishes/${created.body.id}`).expect(204)
  expect(readdirSync(photosDirectory)).toEqual([])
})

it('serves a thumbnail that could not be stored', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => undefined)
  const photoStorage = new LocalPhotoStorage(createTemporaryDirectory())
  const app = createTestApp({ photoStorage })
  const created = await postDish(app, GINGER_CHICKEN).attach(
    'photo',
    await createLargePhoto(),
    'chicken.jpg',
  )
  vi.spyOn(photoStorage, 'write').mockRejectedValue(new Error('storage is down'))

  const thumbnail = await request(app).get(created.body.thumbnailUrl)

  expect(thumbnail.status).toBe(200)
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

it('reports a missing dish', async () => {
  const response = await request(createTestApp()).get(`/api/dishes/${UNKNOWN_DISH_ID}`)

  expect(response.status).toBe(404)
})

it.each([
  UNKNOWN_DISH_ID + '.jpg',
  UNKNOWN_DISH_ID + '.jpg/thumbnail',
  '..%2Fdinner-planner.db',
])(
  'reports a missing photo for %s',
  async (fileName) => {
    const response = await request(createTestApp()).get(`/api/photos/${fileName}`)

    expect(response.status).toBe(404)
  },
)

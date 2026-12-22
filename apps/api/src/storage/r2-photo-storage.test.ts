import { createServer } from 'node:http'
import type { RequestListener } from 'node:http'
import request from 'supertest'
import { expect, it, onTestFinished, vi } from 'vitest'
import { createTestApp } from '../test-support/create-test-app'
import { R2PhotoStorage } from './r2-photo-storage'

const PHOTO = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x01])
const DISH_JSON = JSON.stringify({
  name: 'Gà kho gừng',
  kind: 'main',
  status: 'can_cook',
  tags: [],
  cookingMinutes: 40,
  servings: 2,
  isGoodNextDay: true,
  ingredients: [],
  steps: [],
  nutritionPerServing: null,
})

async function startR2Storage(handleRequest: RequestListener): Promise<R2PhotoStorage> {
  const server = createServer(handleRequest)
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', resolve)
  })
  onTestFinished(() => {
    server.close()
  })

  const address = server.address()
  if (!address || typeof address === 'string') throw new Error('Fake R2 has no port')
  return new R2PhotoStorage({
    endpoint: `http://127.0.0.1:${address.port}/`,
    bucket: 'dinner-planner',
    accessKeyId: 'key-id',
    secretAccessKey: 'secret',
  })
}

function createInMemoryBucket(objects: Map<string, Buffer>): RequestListener {
  return async (incoming, response) => {
    const key = incoming.url ?? ''
    const body = Buffer.concat(await incoming.toArray())
    if (incoming.method === 'PUT') objects.set(key, body)
    if (incoming.method === 'DELETE') objects.delete(key)
    if (incoming.method !== 'GET') return response.end()

    const object = objects.get(key)
    if (object) return response.end(object)
    return response.writeHead(404).end('<Error><Code>NoSuchKey</Code></Error>')
  }
}

it('reads back a photo it wrote under the photos prefix', async () => {
  const objects = new Map<string, Buffer>()
  const storage = await startR2Storage(createInMemoryBucket(objects))

  await storage.write('a.jpg', PHOTO)

  expect([...objects.keys()]).toEqual(['/dinner-planner/photos/a.jpg'])
  expect(await storage.read('a.jpg')).toEqual(PHOTO)
})

it('finds no photo after removing it', async () => {
  const storage = await startR2Storage(createInMemoryBucket(new Map()))
  await storage.write('a.jpg', PHOTO)

  await storage.remove('a.jpg')

  expect(await storage.read('a.jpg')).toBeNull()
})

it('fails instead of reporting a missing photo when the bucket does not exist', async () => {
  const storage = await startR2Storage((_request, response) => {
    response.writeHead(404).end('<Error><Code>NoSuchBucket</Code></Error>')
  })

  await expect(storage.read('a.jpg')).rejects.toThrow('NoSuchBucket')
})

it('does not save a dish when R2 rejects its photo', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => undefined)
  const photoStorage = await startR2Storage((_request, response) => {
    response.writeHead(403).end('<Error><Code>AccessDenied</Code></Error>')
  })
  const app = createTestApp({ photoStorage })

  const created = await request(app)
    .post('/api/dishes')
    .field('dish', DISH_JSON)
    .attach('photo', PHOTO, 'a.jpg')
  const dishes = await request(app).get('/api/dishes')

  expect(created.status).toBe(500)
  expect(created.body).toEqual({ message: 'Internal server error' })
  expect(dishes.body).toEqual([])
})

import { healthResponseSchema } from '@dinner-planner/shared/health'
import request from 'supertest'
import { expect, it } from 'vitest'
import { createTestApp } from '../test-support/create-test-app'

it('reports ok when the API is running', async () => {
  const response = await request(createTestApp()).get('/api/health')

  expect(response.status).toBe(200)
  expect(healthResponseSchema.parse(response.body)).toEqual({ status: 'ok' })
})

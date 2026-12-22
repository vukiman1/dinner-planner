import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { API_PATHS } from '@dinner-planner/shared/api-paths'
import type { Express } from 'express'
import request from 'supertest'
import { expect, it } from 'vitest'
import { createTestApp } from '../test-support/create-test-app'
import { createTemporaryDirectory } from '../test-support/temporary-directory'

const WEB_APP_HTML = '<title>Dinner planner</title>'

function createAppWithWeb(): Express {
  const webDirectory = createTemporaryDirectory()
  writeFileSync(join(webDirectory, 'index.html'), WEB_APP_HTML)
  return createTestApp({ webDirectory })
}

it.each(['/', '/library/new'])('opens the web app at %s', async (path) => {
  const response = await request(createAppWithWeb()).get(path)

  expect(response.status).toBe(200)
  expect(response.text).toBe(WEB_APP_HTML)
})

it('answers an unknown API route with a JSON 404 instead of the web app', async () => {
  const response = await request(createAppWithWeb()).get(`${API_PATHS.root}/unknown`)

  expect(response.status).toBe(404)
  expect(response.type).toBe('application/json')
})

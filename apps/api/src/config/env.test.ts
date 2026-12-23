import { expect, it } from 'vitest'
import { readEnv } from './env'

const R2_VARIABLES = {
  R2_ENDPOINT: 'https://account.r2.cloudflarestorage.com',
  R2_BUCKET: 'dinner-planner',
  R2_ACCESS_KEY_ID: 'key-id',
  R2_SECRET_ACCESS_KEY: 'secret',
}

it('leaves R2 off when none of its variables are set', () => {
  expect(readEnv({}).r2).toBeNull()
})

it('reads the R2 settings when all of its variables are set', () => {
  expect(readEnv(R2_VARIABLES).r2).toEqual({
    endpoint: 'https://account.r2.cloudflarestorage.com',
    bucket: 'dinner-planner',
    accessKeyId: 'key-id',
    secretAccessKey: 'secret',
  })
})

it.each(Object.keys(R2_VARIABLES))('refuses to start when only %s is missing', (name) => {
  expect(() => readEnv({ ...R2_VARIABLES, [name]: undefined })).toThrow(name)
})

it('refuses to start with an admin token that is easy to guess', () => {
  expect(() => readEnv({ ADMIN_TOKEN: 'short' })).toThrow('ADMIN_TOKEN')
})

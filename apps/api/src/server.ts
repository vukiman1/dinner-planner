import { join } from 'node:path'
import { createApp } from './app'
import { readEnv } from './config/env'
import { LocalPhotoStorage } from './storage/local-photo-storage'
import { R2PhotoStorage } from './storage/r2-photo-storage'

const PHOTOS_DIRECTORY_NAME = 'photos'

const env = readEnv(process.env)
const photoStorage = env.r2
  ? new R2PhotoStorage(env.r2)
  : new LocalPhotoStorage(join(env.DATA_DIR, PHOTOS_DIRECTORY_NAME))

const app = createApp({
  dataDirectory: env.DATA_DIR,
  webDirectory: env.WEB_DIR,
  adminToken: env.ADMIN_TOKEN ?? null,
  photoStorage,
})

app.listen(env.API_PORT, (error?: Error): void => {
  if (error) throw error
  console.log(`API listening on http://localhost:${env.API_PORT}`)
  console.log(env.r2 ? `Photos: R2 bucket ${env.r2.bucket}` : `Photos: local disk ${env.DATA_DIR}`)
})

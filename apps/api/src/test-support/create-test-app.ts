import { join } from 'node:path'
import type { Express } from 'express'
import { createApp } from '../app'
import { LocalPhotoStorage } from '../storage/local-photo-storage'
import type { PhotoStorage } from '../storage/photo-storage'
import { createTemporaryDirectory } from './temporary-directory'

interface TestAppOptions {
  readonly dataDirectory?: string
  readonly photoStorage?: PhotoStorage
  readonly webDirectory?: string
  readonly adminToken?: string | null
}

export function createTestApp({
  dataDirectory = createTemporaryDirectory(),
  photoStorage = new LocalPhotoStorage(join(dataDirectory, 'photos')),
  webDirectory,
  adminToken = null,
}: TestAppOptions = {}): Express {
  return createApp({ dataDirectory, photoStorage, webDirectory, adminToken })
}

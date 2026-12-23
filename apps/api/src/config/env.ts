import { fileURLToPath } from 'node:url'
import { z } from 'zod'
import type { R2Settings } from '../storage/r2-photo-storage'

const DEFAULT_API_PORT = 3001
const MIN_ADMIN_TOKEN_LENGTH = 32
const DEFAULT_DATA_DIRECTORY = fileURLToPath(new URL('../../data', import.meta.url))

const serverSchema = z.object({
  API_PORT: z.coerce.number().int().min(1).max(65535).default(DEFAULT_API_PORT),
  DATA_DIR: z.string().min(1).default(DEFAULT_DATA_DIRECTORY),
  WEB_DIR: z.string().min(1).optional(),
  ADMIN_TOKEN: z.string().min(MIN_ADMIN_TOKEN_LENGTH).optional(),
})

const r2Schema = z.object({
  R2_ENDPOINT: z.url({ protocol: /^https?$/ }),
  R2_BUCKET: z.string().min(1),
  R2_ACCESS_KEY_ID: z.string().min(1),
  R2_SECRET_ACCESS_KEY: z.string().min(1),
})

interface Env extends z.infer<typeof serverSchema> {
  readonly r2: R2Settings | null
}

export function readEnv(variables: NodeJS.ProcessEnv): Env {
  return { ...serverSchema.parse(variables), r2: readR2Settings(variables) }
}

function readR2Settings(variables: NodeJS.ProcessEnv): R2Settings | null {
  const isR2Configured = Object.keys(r2Schema.shape).some((name) => variables[name] !== undefined)
  if (!isR2Configured) return null

  const settings = r2Schema.parse(variables)
  return {
    endpoint: settings.R2_ENDPOINT,
    bucket: settings.R2_BUCKET,
    accessKeyId: settings.R2_ACCESS_KEY_ID,
    secretAccessKey: settings.R2_SECRET_ACCESS_KEY,
  }
}

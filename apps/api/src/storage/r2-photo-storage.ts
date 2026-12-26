import { HttpStatus } from '@dinner-planner/shared/http-status'
import { AwsClient } from 'aws4fetch'
import type { PhotoStorage } from './photo-storage'

const PHOTO_KEY_PREFIX = 'photos'
const MAX_RETRIES = 2
const REQUEST_TIMEOUT_MS = 15_000

export interface R2Settings {
  readonly endpoint: string
  readonly bucket: string
  readonly accessKeyId: string
  readonly secretAccessKey: string
}

class R2RequestError extends Error {
  constructor(method: string, key: string, status: number, details: string) {
    super(`R2 ${method} ${key} failed with ${status}: ${details}`)
    this.name = 'R2RequestError'
  }
}

export class R2PhotoStorage implements PhotoStorage {
  private readonly client: AwsClient
  private readonly bucketUrl: string

  constructor({ endpoint, bucket, accessKeyId, secretAccessKey }: R2Settings) {
    this.client = new AwsClient({
      accessKeyId,
      secretAccessKey,
      service: 's3',
      region: 'auto',
      retries: MAX_RETRIES,
    })
    this.bucketUrl = `${endpoint.replace(/\/+$/, '')}/${bucket}`
  }

  async write(fileName: string, photo: Buffer, contentType: string): Promise<void> {
    await this.request('PUT', fileName, {
      body: new Uint8Array(photo),
      headers: { 'Content-Type': contentType },
    })
  }

  async read(fileName: string): Promise<Buffer | null> {
    const response = await this.request('GET', fileName)
    return response && Buffer.from(await response.arrayBuffer())
  }

  async remove(fileName: string): Promise<void> {
    await this.request('DELETE', fileName)
  }

  private async request(
    method: 'GET' | 'PUT' | 'DELETE',
    fileName: string,
    init?: RequestInit,
  ): Promise<Response | null> {
    const key = `${PHOTO_KEY_PREFIX}/${encodeURIComponent(fileName)}`
    const response = await this.client.fetch(`${this.bucketUrl}/${key}`, {
      ...init,
      method,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
    if (response.ok) return response

    const details = await response.text()
    if (method === 'GET' && response.status === HttpStatus.NotFound && isMissingObject(details)) {
      return null
    }
    throw new R2RequestError(method, key, response.status, details)
  }
}

function isMissingObject(errorDetails: string): boolean {
  return errorDetails.includes('<Code>NoSuchKey</Code>')
}

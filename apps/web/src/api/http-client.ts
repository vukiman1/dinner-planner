import type { z } from 'zod'

const REQUEST_TIMEOUT_MS = 15_000

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

async function send(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(path, init)
  if (!response.ok) {
    throw new ApiError(
      response.status,
      `${init?.method ?? 'GET'} ${path} failed with ${response.status}: ${await response.text()}`,
    )
  }
  return response
}

export async function requestJson<Schema extends z.ZodType>(
  path: string,
  schema: Schema,
  init?: RequestInit,
): Promise<z.output<Schema>> {
  const response = await send(path, init)
  return schema.parse(await response.json())
}

export function getJson<Schema extends z.ZodType>(
  path: string,
  schema: Schema,
): Promise<z.output<Schema>> {
  return requestJson(path, schema, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
}

export async function putJson(path: string, body: unknown): Promise<void> {
  await send(path, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
}

export async function sendDelete(path: string): Promise<void> {
  await send(path, { method: 'DELETE', signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
}

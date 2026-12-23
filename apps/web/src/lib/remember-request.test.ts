import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { rememberRequest } from '@/lib/remember-request'

const MAX_AGE_MS = 1000

function rejectAfter(delayMs: number): Promise<never> {
  return new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), delayMs))
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

it('reuses a recent response', async () => {
  const request = vi.fn().mockResolvedValueOnce('first').mockResolvedValueOnce('second')
  const { load } = rememberRequest(request, MAX_AGE_MS)
  await load()
  expect(await load()).toBe('first')
})

it('requests again when the response is too old', async () => {
  const request = vi.fn().mockResolvedValueOnce('first').mockResolvedValueOnce('second')
  const { load } = rememberRequest(request, MAX_AGE_MS)
  await load()
  vi.advanceTimersByTime(MAX_AGE_MS)
  expect(await load()).toBe('second')
})

it('requests again after being told to forget', async () => {
  const request = vi.fn().mockResolvedValueOnce('first').mockResolvedValueOnce('second')
  const { load, forget } = rememberRequest(request, MAX_AGE_MS)
  await load()
  forget()
  expect(await load()).toBe('second')
})

it('does not remember a failed request', async () => {
  const request = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce('dishes')
  const { load } = rememberRequest(request, MAX_AGE_MS)
  await expect(load()).rejects.toThrow('offline')
  expect(await load()).toBe('dishes')
})

it('reloads on demand and remembers the new response', async () => {
  const request = vi.fn().mockResolvedValueOnce('first').mockResolvedValueOnce('second')
  const { load, reload } = rememberRequest(request, MAX_AGE_MS)
  await load()
  expect(await reload()).toBe('second')
  expect(await load()).toBe('second')
})

it('keeps the newer response when an older request fails late', async () => {
  const request = vi
    .fn()
    .mockImplementationOnce(() => rejectAfter(MAX_AGE_MS / 2))
    .mockResolvedValueOnce('newer')
  const { load, reload } = rememberRequest(request, MAX_AGE_MS)
  const olderResponse = expect(load()).rejects.toThrow('timeout')
  await reload()
  vi.advanceTimersByTime(MAX_AGE_MS / 2)
  await olderResponse
  expect(await load()).toBe('newer')
})

import { createHash, timingSafeEqual } from 'node:crypto'
import type { NextFunction, Request, RequestHandler, Response } from 'express'

export class UnauthorizedError extends Error {
  constructor() {
    super('A valid admin token is required')
    this.name = 'UnauthorizedError'
  }
}

export function requireAdminToken(adminToken: string | null): RequestHandler {
  return (request: Request, _response: Response, next: NextFunction): void => {
    const isAuthorized =
      adminToken !== null &&
      isSameSecret(request.headers.authorization ?? '', `Bearer ${adminToken}`)
    if (!isAuthorized) throw new UnauthorizedError()
    next()
  }
}

function isSameSecret(received: string, expected: string): boolean {
  return timingSafeEqual(hash(received), hash(expected))
}

function hash(text: string): Buffer {
  return createHash('sha256').update(text).digest()
}

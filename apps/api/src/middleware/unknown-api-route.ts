import { HttpStatus } from '@dinner-planner/shared/http-status'
import type { Request, Response } from 'express'

export function rejectUnknownApiRoute(request: Request, response: Response): void {
  response
    .status(HttpStatus.NotFound)
    .json({ message: `No API route for ${request.method} ${request.originalUrl}` })
}

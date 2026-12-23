import { HttpStatus } from '@dinner-planner/shared/http-status'
import type { NextFunction, Request, Response } from 'express'
import { MulterError } from 'multer'
import { z } from 'zod'
import { DishNotFoundError } from '../services/dish.service'
import { PhotoNotFoundError, UnsupportedPhotoError } from '../services/photo.service'
import { RequestValidationError } from '../validation/parse-request'
import { UnauthorizedError } from './require-admin-token'

const clientHttpErrorSchema = z.object({
  status: z.number().int().min(HttpStatus.BadRequest).lt(HttpStatus.InternalServerError),
})

export function handleError(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (response.headersSent) {
    next(error)
    return
  }

  const status = resolveStatus(error)
  if (status === HttpStatus.InternalServerError) console.error(error)

  const isExposable = status !== HttpStatus.InternalServerError && error instanceof Error
  response.status(status).json({ message: isExposable ? error.message : 'Internal server error' })
}

function resolveStatus(error: unknown): number {
  if (error instanceof RequestValidationError) return HttpStatus.BadRequest
  if (error instanceof UnauthorizedError) return HttpStatus.Unauthorized
  if (error instanceof DishNotFoundError) return HttpStatus.NotFound
  if (error instanceof PhotoNotFoundError) return HttpStatus.NotFound
  if (error instanceof UnsupportedPhotoError) return HttpStatus.UnsupportedMediaType
  if (error instanceof MulterError) {
    return error.code === 'LIMIT_FILE_SIZE' ? HttpStatus.PayloadTooLarge : HttpStatus.BadRequest
  }

  const clientHttpError = clientHttpErrorSchema.safeParse(error)
  return clientHttpError.success ? clientHttpError.data.status : HttpStatus.InternalServerError
}

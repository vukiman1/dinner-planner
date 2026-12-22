import type { HealthResponse } from '@dinner-planner/shared/health'
import { Router } from 'express'
import type { Request, Response } from 'express'

export const healthRouter = Router()

healthRouter.get('/', (_request: Request, response: Response<HealthResponse>): void => {
  response.json({ status: 'ok' })
})

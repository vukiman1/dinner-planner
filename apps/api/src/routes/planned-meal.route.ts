import { HttpStatus } from '@dinner-planner/shared/http-status'
import { dateRangeSchema, mealPlanChangeSchema } from '@dinner-planner/shared/planned-meal'
import type { PlannedMeal } from '@dinner-planner/shared/planned-meal'
import { Router } from 'express'
import type { Request, Response } from 'express'
import type { PlannedMealService } from '../services/planned-meal.service'
import { parseRequest } from '../validation/parse-request'

export function createPlannedMealRouter(plannedMealService: PlannedMealService): Router {
  const router = Router()

  router.get('/', (request: Request, response: Response<PlannedMeal[]>): void => {
    response.json(plannedMealService.listMeals(parseRequest(dateRangeSchema, request.query)))
  })

  router.put('/', (request: Request, response: Response): void => {
    plannedMealService.changePlan(parseRequest(mealPlanChangeSchema.array(), request.body))
    response.sendStatus(HttpStatus.NoContent)
  })

  return router
}

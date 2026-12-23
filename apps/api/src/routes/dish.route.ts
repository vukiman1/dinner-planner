import { newDishSchema } from '@dinner-planner/shared/dish'
import type { Dish } from '@dinner-planner/shared/dish'
import { HttpStatus } from '@dinner-planner/shared/http-status'
import { Router } from 'express'
import type { Request, RequestHandler, Response } from 'express'
import multer, { memoryStorage } from 'multer'
import { z } from 'zod'
import type { DishService } from '../services/dish.service'
import { jsonField } from '../validation/json-field'
import { parseRequest } from '../validation/parse-request'

const MAX_PHOTO_BYTES = 5 * 1024 * 1024

const newDishFormSchema = z.object({ dish: jsonField(newDishSchema) })

type DishParams = Record<'dishId', string>

export function createDishRouter(
  dishService: DishService,
  requireAdmin: RequestHandler<DishParams>,
): Router {
  const router = Router()
  const uploadPhoto = multer({
    storage: memoryStorage(),
    limits: { fileSize: MAX_PHOTO_BYTES, files: 1 },
  }).single('photo')

  router.get('/', (_request: Request, response: Response<Dish[]>): void => {
    response.json(dishService.listDishes())
  })

  router.post('/', uploadPhoto, async (request: Request, response: Response<Dish>): Promise<void> => {
    const { dish } = parseRequest(newDishFormSchema, request.body)
    response.status(HttpStatus.Created).json(await dishService.createDish(dish, request.file?.buffer ?? null))
  })

  router.get('/:dishId', (request: Request<DishParams>, response: Response<Dish>): void => {
    response.json(dishService.getDish(request.params.dishId))
  })

  router.put(
    '/:dishId',
    requireAdmin,
    uploadPhoto,
    async (request: Request<DishParams>, response: Response<Dish>): Promise<void> => {
      const { dish } = parseRequest(newDishFormSchema, request.body)
      response.json(
        await dishService.updateDish(request.params.dishId, dish, request.file?.buffer ?? null),
      )
    },
  )

  router.delete(
    '/:dishId',
    requireAdmin,
    async (request: Request<DishParams>, response: Response): Promise<void> => {
      await dishService.deleteDish(request.params.dishId)
      response.sendStatus(HttpStatus.NoContent)
    },
  )

  return router
}

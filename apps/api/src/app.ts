import { join } from 'node:path'
import { API_PATHS } from '@dinner-planner/shared/api-paths'
import express from 'express'
import type { Express } from 'express'
import { openDatabase } from './database/connection'
import { handleError } from './middleware/error-handler'
import { requireAdminToken } from './middleware/require-admin-token'
import { rejectUnknownApiRoute } from './middleware/unknown-api-route'
import { DishRepository } from './repositories/dish.repository'
import { PlannedMealRepository } from './repositories/planned-meal.repository'
import { createDishRouter } from './routes/dish.route'
import { healthRouter } from './routes/health.route'
import { createPhotoRouter } from './routes/photo.route'
import { createPlannedMealRouter } from './routes/planned-meal.route'
import { createWebAppRouter } from './routes/web-app.route'
import { DishService } from './services/dish.service'
import { PhotoService } from './services/photo.service'
import { PlannedMealService } from './services/planned-meal.service'
import type { PhotoStorage } from './storage/photo-storage'

const DATABASE_FILE_NAME = 'dinner-planner.db'

interface AppOptions {
  readonly dataDirectory: string
  readonly photoStorage: PhotoStorage
  readonly webDirectory?: string
  readonly adminToken: string | null
}

export function createApp({
  dataDirectory,
  photoStorage,
  webDirectory,
  adminToken,
}: AppOptions): Express {
  const database = openDatabase(join(dataDirectory, DATABASE_FILE_NAME))
  const photoService = new PhotoService(photoStorage)
  const dishService = new DishService(new DishRepository(database), photoService)
  const plannedMealService = new PlannedMealService(new PlannedMealRepository(database), dishService)

  const app = express()

  app.use(express.json())
  app.use(API_PATHS.health, healthRouter)
  app.use(API_PATHS.dishes, createDishRouter(dishService, requireAdminToken(adminToken)))
  app.use(API_PATHS.plannedMeals, createPlannedMealRouter(plannedMealService))
  app.use(API_PATHS.photos, createPhotoRouter(photoService))
  app.use(API_PATHS.root, rejectUnknownApiRoute)
  if (webDirectory) app.use(createWebAppRouter(webDirectory))
  app.use(handleError)

  return app
}

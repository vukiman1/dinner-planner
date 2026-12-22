import { Router } from 'express'
import type { Request, Response } from 'express'
import type { PhotoService } from '../services/photo.service'

const PHOTO_CACHE_CONTROL = 'private, max-age=31536000, immutable'

interface PhotoParams {
  fileName: string
}

export function createPhotoRouter(photoService: PhotoService): Router {
  const router = Router()

  router.get('/:fileName', async (request: Request<PhotoParams>, response: Response): Promise<void> => {
    const photo = await photoService.getPhoto(request.params.fileName)
    response.type('image/jpeg').set('Cache-Control', PHOTO_CACHE_CONTROL).send(photo)
  })

  return router
}

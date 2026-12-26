import { Router } from 'express'
import type { Request, Response } from 'express'
import { PHOTO_CONTENT_TYPE, THUMBNAIL_CONTENT_TYPE } from '../services/photo.service'
import type { PhotoService } from '../services/photo.service'

const PHOTO_CACHE_CONTROL = 'private, max-age=31536000, immutable'

interface PhotoParams {
  fileName: string
}

export function createPhotoRouter(photoService: PhotoService): Router {
  const router = Router()

  router.get('/:fileName', async (request: Request<PhotoParams>, response: Response): Promise<void> => {
    const photo = await photoService.getPhoto(request.params.fileName)
    response.type(PHOTO_CONTENT_TYPE).set('Cache-Control', PHOTO_CACHE_CONTROL).send(photo)
  })

  router.get(
    '/:fileName/thumbnail',
    async (request: Request<PhotoParams>, response: Response): Promise<void> => {
      const thumbnail = await photoService.getThumbnail(request.params.fileName)
      response.type(THUMBNAIL_CONTENT_TYPE).set('Cache-Control', PHOTO_CACHE_CONTROL).send(thumbnail)
    },
  )

  return router
}

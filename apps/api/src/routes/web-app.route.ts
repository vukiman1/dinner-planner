import express, { Router } from 'express'
import type { Request, Response } from 'express'

const WEB_APP_ENTRY_FILE = 'index.html'

export function createWebAppRouter(webDirectory: string): Router {
  const router = Router()

  router.use(express.static(webDirectory))
  router.get('/{*path}', (_request: Request, response: Response): void => {
    response.sendFile(WEB_APP_ENTRY_FILE, { root: webDirectory })
  })

  return router
}

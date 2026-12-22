import { HttpStatus } from '@dinner-planner/shared/http-status'
import type { ReactElement } from 'react'
import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function ErrorPage(): ReactElement {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === HttpStatus.NotFound) return <NotFoundPage />

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-5 py-24 text-center">
      <h1 className="text-2xl font-bold">Có lỗi xảy ra</h1>
      <p className="mt-2 text-ink-soft">Kiểm tra kết nối mạng rồi tải lại trang.</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="button-primary mt-6"
      >
        Tải lại
      </button>
    </main>
  )
}

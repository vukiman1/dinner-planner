import type { ReactElement } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import { useNavigationDirection } from '@/hooks/useNavigationDirection'

export function RootLayout(): ReactElement {
  const direction = useNavigationDirection()

  return (
    <div
      data-navigation-direction={direction}
      className="mx-auto flex min-h-dvh max-w-md flex-col overflow-x-clip pt-[env(safe-area-inset-top)]"
    >
      <Outlet />
      <ScrollRestoration />
    </div>
  )
}

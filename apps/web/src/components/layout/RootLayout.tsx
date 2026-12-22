import type { ReactElement } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { BottomNavbar } from '@/components/layout/BottomNavbar'
import { PageSkeleton } from '@/components/skeleton/PageSkeleton'
import { useNavigationDirection } from '@/hooks/useNavigationDirection'
import { useSlowNavigationPathname } from '@/hooks/useSlowNavigationPathname'
import { findActiveTabIndex, NO_ACTIVE_TAB } from '@/lib/find-active-tab-index'

export function RootLayout(): ReactElement {
  const location = useLocation()
  const slowPathname = useSlowNavigationPathname()
  const isSkeleton = slowPathname !== undefined
  const pathname = slowPathname ?? location.pathname

  const direction = useNavigationDirection({ pathname, isSkeleton })
  const activeTabIndex = findActiveTabIndex(pathname)

  return (
    <div
      data-navigation-direction={direction}
      className="mx-auto flex min-h-dvh max-w-md flex-col overflow-x-clip pt-[env(safe-area-inset-top)]"
    >
      {isSkeleton ? <PageSkeleton pathname={pathname} /> : <Outlet />}
      {activeTabIndex !== NO_ACTIVE_TAB && <BottomNavbar activeTabIndex={activeTabIndex} />}
      <ScrollRestoration />
    </div>
  )
}

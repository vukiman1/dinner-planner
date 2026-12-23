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
  const pathname = slowPathname ?? location.pathname

  const direction = useNavigationDirection(pathname)
  const activeTabIndex = findActiveTabIndex(pathname)

  return (
    <div
      data-navigation-direction={direction}
      className="mx-auto flex min-h-dvh max-w-md flex-col overflow-x-clip pt-safe-top"
    >
      {/* Shared by the skeleton and its page, so the slide goes on when the content arrives. */}
      <div key={pathname} className="page-slide-in flex flex-1 flex-col">
        {slowPathname ? <PageSkeleton pathname={slowPathname} /> : <Outlet />}
      </div>
      {activeTabIndex !== NO_ACTIVE_TAB && <BottomNavbar activeTabIndex={activeTabIndex} />}
      <ScrollRestoration />
    </div>
  )
}

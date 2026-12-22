import { matchPath } from 'react-router-dom'
import { NAVIGATION_TABS } from '@/config/navigation-tabs'

export const NO_ACTIVE_TAB = -1

export function findActiveTabIndex(pathname: string): number {
  return NAVIGATION_TABS.findIndex(
    ({ path, childPath }) => pathname === path || (childPath && matchPath(childPath, pathname)),
  )
}

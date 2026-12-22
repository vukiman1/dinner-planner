import { matchPath } from 'react-router-dom'
import { NAVIGATION_TABS } from '@/config/navigation-tabs'
import { ROUTE_PATHS } from '@/config/route-paths'

export enum NavigationDirection {
  Forward = 'forward',
  Back = 'back',
}

const MEAL_PATHS = [ROUTE_PATHS.meal, ROUTE_PATHS.plannedMeal]

enum PageDepth {
  Tab,
  Meal,
  Dish,
}

function findTabIndex(pathname: string): number {
  return NAVIGATION_TABS.findIndex(({ path }) => path === pathname)
}

function getPageDepth(pathname: string): PageDepth {
  if (findTabIndex(pathname) !== -1) return PageDepth.Tab
  const isMeal = MEAL_PATHS.some((path) => matchPath(path, pathname))
  return isMeal ? PageDepth.Meal : PageDepth.Dish
}

export function getNavigationDirection(
  fromPathname: string,
  toPathname: string,
): NavigationDirection {
  const depthChange = getPageDepth(toPathname) - getPageDepth(fromPathname)
  const tabChange = findTabIndex(toPathname) - findTabIndex(fromPathname)
  const isMovingBack = depthChange < 0 || (depthChange === 0 && tabChange < 0)
  return isMovingBack ? NavigationDirection.Back : NavigationDirection.Forward
}

export interface DisplayedPage {
  readonly pathname: string
  readonly isSkeleton: boolean
}

export function getEntryDirection(
  from: DisplayedPage,
  to: DisplayedPage,
): NavigationDirection | undefined {
  if (from.pathname === to.pathname) return undefined
  return getNavigationDirection(from.pathname, to.pathname)
}

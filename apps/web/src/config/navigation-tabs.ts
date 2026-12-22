import { ROUTE_PATHS } from '@/config/route-paths'

interface NavigationTab {
  readonly path: string
  readonly childPath?: string
  readonly label: string
  readonly iconPath: string
}

const HOME_ICON_PATH = 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z'
const BASKET_ICON_PATH = 'M7 9l5-6 5 6M10 13v4M14 13v4M4 9h16l-2 12H6z'
const CALENDAR_ICON_PATH =
  'M6 5h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM7 3v4M17 3v4M3 10h18M8 14h2M14 14h2M8 17h2'
const GRID_ICON_PATH =
  'M5 3h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM16 3h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM5 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zM16 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z'

export const NAVIGATION_TABS: readonly NavigationTab[] = [
  {
    path: ROUTE_PATHS.today,
    childPath: ROUTE_PATHS.meal,
    label: 'Hôm nay',
    iconPath: HOME_ICON_PATH,
  },
  { path: ROUTE_PATHS.ingredients, label: 'Nguyên liệu', iconPath: BASKET_ICON_PATH },
  {
    path: ROUTE_PATHS.week,
    childPath: ROUTE_PATHS.plannedMeal,
    label: 'Lịch tuần',
    iconPath: CALENDAR_ICON_PATH,
  },
  { path: ROUTE_PATHS.library, label: 'Thư viện', iconPath: GRID_ICON_PATH },
]

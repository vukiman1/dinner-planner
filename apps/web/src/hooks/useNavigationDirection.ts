import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { getNavigationDirection } from '@/lib/navigation-direction'
import type { NavigationDirection } from '@/lib/navigation-direction'

interface LastNavigation {
  readonly pathname: string
  readonly direction?: NavigationDirection
}

export function useNavigationDirection(): NavigationDirection | undefined {
  const { pathname } = useLocation()
  const [lastNavigation, setLastNavigation] = useState<LastNavigation>({ pathname })

  if (pathname !== lastNavigation.pathname) {
    setLastNavigation({
      pathname,
      direction: getNavigationDirection(lastNavigation.pathname, pathname),
    })
  }

  return lastNavigation.direction
}

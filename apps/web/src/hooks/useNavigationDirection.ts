import { useState } from 'react'
import { getNavigationDirection } from '@/lib/navigation-direction'
import type { NavigationDirection } from '@/lib/navigation-direction'

interface PageEntry {
  readonly pathname: string
  readonly direction?: NavigationDirection
}

export function useNavigationDirection(pathname: string): NavigationDirection | undefined {
  const [lastEntry, setLastEntry] = useState<PageEntry>({ pathname })

  if (pathname !== lastEntry.pathname) {
    setLastEntry({ pathname, direction: getNavigationDirection(lastEntry.pathname, pathname) })
  }

  return lastEntry.direction
}

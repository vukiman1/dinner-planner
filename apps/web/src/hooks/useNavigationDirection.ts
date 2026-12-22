import { useState } from 'react'
import { getEntryDirection } from '@/lib/navigation-direction'
import type { DisplayedPage, NavigationDirection } from '@/lib/navigation-direction'

interface PageEntry {
  readonly page: DisplayedPage
  readonly direction?: NavigationDirection
}

export function useNavigationDirection(page: DisplayedPage): NavigationDirection | undefined {
  const [lastEntry, setLastEntry] = useState<PageEntry>({ page })

  if (
    page.pathname !== lastEntry.page.pathname ||
    page.isSkeleton !== lastEntry.page.isSkeleton
  ) {
    setLastEntry({ page, direction: getEntryDirection(lastEntry.page, page) })
  }

  return lastEntry.direction
}

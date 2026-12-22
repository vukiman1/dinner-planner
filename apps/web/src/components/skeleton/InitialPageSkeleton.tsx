import type { ReactElement } from 'react'
import { useLocation } from 'react-router-dom'
import { PageSkeleton } from '@/components/skeleton/PageSkeleton'

export function InitialPageSkeleton(): ReactElement {
  const { pathname } = useLocation()
  return <PageSkeleton pathname={pathname} />
}

import type { ReactElement } from 'react'
import { Page } from '@/components/layout/Page'
import { Skeleton } from '@/components/ui/Skeleton'
import { SkeletonList } from '@/components/ui/SkeletonList'
import { PAGE_TITLES } from '@/config/page-titles'
import { ROUTE_PATHS } from '@/config/route-paths'

const FIELD_COUNT = 5

export function NewDishSkeleton(): ReactElement {
  return (
    <Page title={PAGE_TITLES.newDish} backFallbackPath={ROUTE_PATHS.library}>
      <Skeleton className="mb-3 h-23 rounded-3xl" />
      <SkeletonList count={FIELD_COUNT} className="flex flex-col gap-3">
        <Skeleton className="mb-2.5 h-3.5 w-1/4 rounded-full" />
        <Skeleton className="h-11.5 rounded-2xl" />
      </SkeletonList>
    </Page>
  )
}

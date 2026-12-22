import type { ReactElement } from 'react'
import { Page } from '@/components/layout/Page'
import { Skeleton } from '@/components/ui/Skeleton'
import { SkeletonList } from '@/components/ui/SkeletonList'
import { PAGE_TITLES } from '@/config/page-titles'

const DAY_COUNT = 7

export function WeekSkeleton(): ReactElement {
  return (
    <Page title={PAGE_TITLES.week}>
      <div className="mb-3 flex items-center justify-between">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-4 w-32 rounded-full" />
        <Skeleton className="size-10 rounded-full" />
      </div>
      <SkeletonList count={DAY_COUNT} className="flex flex-col gap-2">
        <div className="week-row">
          <Skeleton className="h-9 w-9 shrink-0 rounded-xl" />
          <Skeleton className="size-11.5 shrink-0 rounded-xl" />
          <Skeleton className="h-4 w-1/2 rounded-full" />
        </div>
      </SkeletonList>
    </Page>
  )
}

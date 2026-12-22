import type { ReactElement } from 'react'
import { DishCardSkeleton } from '@/components/dish/DishCardSkeleton'
import { Page } from '@/components/layout/Page'
import { Skeleton } from '@/components/ui/Skeleton'
import { SkeletonList } from '@/components/ui/SkeletonList'
import { PAGE_TITLES } from '@/config/page-titles'

const DISH_COUNT = 6

export function LibrarySkeleton(): ReactElement {
  return (
    <Page
      title={PAGE_TITLES.library}
      action={<Skeleton className="h-10 w-29 shrink-0 rounded-full" />}
    >
      <Skeleton className="mb-3 h-13 rounded-3xl" />
      <Skeleton className="mb-3 h-10 w-4/5 rounded-full" />
      <SkeletonList count={DISH_COUNT} className="grid grid-cols-2 gap-3">
        <DishCardSkeleton />
      </SkeletonList>
    </Page>
  )
}

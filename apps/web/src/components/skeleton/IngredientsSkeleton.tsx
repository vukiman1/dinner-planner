import type { ReactElement } from 'react'
import { Page } from '@/components/layout/Page'
import { Skeleton } from '@/components/ui/Skeleton'
import { SkeletonList } from '@/components/ui/SkeletonList'
import { PAGE_TITLES } from '@/config/page-titles'

const SUGGESTION_COUNT = 9

export function IngredientsSkeleton(): ReactElement {
  return (
    <Page title={PAGE_TITLES.ingredients}>
      <Skeleton className="mb-3 h-13 rounded-3xl" />
      <SkeletonList count={SUGGESTION_COUNT} className="flex flex-wrap gap-2">
        <Skeleton className="h-10 w-24 rounded-full" />
      </SkeletonList>
    </Page>
  )
}

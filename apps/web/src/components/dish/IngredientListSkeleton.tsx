import type { ReactElement } from 'react'
import { Skeleton } from '@/components/ui/Skeleton'
import { SkeletonList } from '@/components/ui/SkeletonList'

const ROW_COUNT = 5

export function IngredientListSkeleton(): ReactElement {
  return (
    <div className="glass-card rounded-3xl p-4.5">
      <SkeletonList count={ROW_COUNT} className="flex flex-col gap-5">
        <div className="flex justify-between">
          <Skeleton className="h-3.5 w-2/5 rounded-full" />
          <Skeleton className="h-3.5 w-1/6 rounded-full" />
        </div>
      </SkeletonList>
    </div>
  )
}

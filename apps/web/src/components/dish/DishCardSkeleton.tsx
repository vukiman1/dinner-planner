import type { ReactElement } from 'react'
import { Skeleton } from '@/components/ui/Skeleton'

export function DishCardSkeleton(): ReactElement {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <Skeleton className="aspect-4/3" />
      <div className="flex flex-col gap-3 p-3">
        <Skeleton className="h-4 w-4/5 rounded-full" />
        <Skeleton className="h-3.5 w-1/2 rounded-full" />
      </div>
    </div>
  )
}

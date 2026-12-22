import type { ReactElement } from 'react'
import { Skeleton } from '@/components/ui/Skeleton'

export function DishCardSkeleton(): ReactElement {
  return (
    <div className="glass-card rounded-3xl p-1.5 pb-3">
      <Skeleton className="h-24 rounded-[1.125rem]" />
      <div className="mt-2 px-2">
        <Skeleton className="h-4.5 w-4/5 rounded-full" />
        <Skeleton className="mt-1.5 h-4 w-1/2 rounded-full" />
      </div>
    </div>
  )
}

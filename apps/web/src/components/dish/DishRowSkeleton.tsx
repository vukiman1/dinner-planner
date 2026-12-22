import type { ReactElement } from 'react'
import { Skeleton } from '@/components/ui/Skeleton'

export function DishRowSkeleton(): ReactElement {
  return (
    <div className="glass-card flex items-center gap-3 rounded-3xl p-2 pr-3.5">
      <Skeleton className="size-18 shrink-0 rounded-2xl" />
      <div className="flex flex-1 flex-col gap-2.5">
        <Skeleton className="h-4 w-3/5 rounded-full" />
        <Skeleton className="h-3 w-1/4 rounded-full" />
      </div>
    </div>
  )
}

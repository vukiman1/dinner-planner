import type { ReactElement } from 'react'
import { Skeleton } from '@/components/ui/Skeleton'

export function MealCardSkeleton(): ReactElement {
  return (
    <div className="glass-card flex items-center gap-3 rounded-[1.625rem] p-1.5">
      <Skeleton className="h-27 w-[37%] max-w-32.5 shrink-0 rounded-[1.25rem]" />
      <div className="flex flex-1 flex-col gap-2.5 pr-2">
        <Skeleton className="h-4 w-4/5 rounded-full" />
        <Skeleton className="h-4 w-1/2 rounded-full" />
        <Skeleton className="h-3 w-1/3 rounded-full" />
      </div>
    </div>
  )
}

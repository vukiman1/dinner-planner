import type { ReactElement } from 'react'
import { IngredientListSkeleton } from '@/components/dish/IngredientListSkeleton'
import { Page } from '@/components/layout/Page'
import { Skeleton } from '@/components/ui/Skeleton'
import { ROUTE_PATHS } from '@/config/route-paths'

export function DishSkeleton(): ReactElement {
  return (
    <Page
      title={<Skeleton className="h-6 w-44 rounded-full" />}
      backFallbackPath={ROUTE_PATHS.library}
    >
      <Skeleton className="aspect-video rounded-2xl" />
      <Skeleton className="mt-5 mb-8 h-4 w-3/5 rounded-full" />
      <IngredientListSkeleton />
    </Page>
  )
}

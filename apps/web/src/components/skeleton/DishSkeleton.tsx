import type { ReactElement } from 'react'
import { IngredientListSkeleton } from '@/components/dish/IngredientListSkeleton'
import { PhotoPage } from '@/components/layout/PhotoPage'
import { Section } from '@/components/ui/Section'
import { Skeleton } from '@/components/ui/Skeleton'
import { INGREDIENT_SECTION_TITLES } from '@/config/ingredient-section-titles'
import { ROUTE_PATHS } from '@/config/route-paths'

export function DishSkeleton(): ReactElement {
  return (
    <PhotoPage photo={<Skeleton className="size-full" />} backFallbackPath={ROUTE_PATHS.library}>
      <div>
        <Skeleton className="h-8 w-44 rounded-full" />
        <Skeleton className="mt-3 h-8.5 w-3/4 rounded-full" />
      </div>
      <Skeleton className="h-11.75 rounded-full" />
      <Section title={INGREDIENT_SECTION_TITLES.toBuy}>
        <IngredientListSkeleton />
      </Section>
    </PhotoPage>
  )
}

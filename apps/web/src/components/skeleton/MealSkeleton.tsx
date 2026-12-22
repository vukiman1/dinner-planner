import type { ReactElement } from 'react'
import { DishRowSkeleton } from '@/components/dish/DishRowSkeleton'
import { IngredientListSkeleton } from '@/components/dish/IngredientListSkeleton'
import { Page } from '@/components/layout/Page'
import { Section } from '@/components/ui/Section'
import { SkeletonList } from '@/components/ui/SkeletonList'
import { PAGE_TITLES } from '@/config/page-titles'
import { ROUTE_PATHS } from '@/config/route-paths'
import { useToday } from '@/hooks/useToday'
import { formatLongDate } from '@/lib/format-date'

const DISH_COUNT = 2

export function MealSkeleton(): ReactElement {
  const today = useToday()

  return (
    <Page
      title={PAGE_TITLES.meal}
      eyebrow={formatLongDate(today)}
      backFallbackPath={ROUTE_PATHS.today}
    >
      <div className="flex flex-col gap-3">
        <SkeletonList count={DISH_COUNT} className="flex flex-col gap-3">
          <DishRowSkeleton />
        </SkeletonList>
        <Section title="Nguyên liệu cần có">
          <IngredientListSkeleton />
        </Section>
      </div>
    </Page>
  )
}

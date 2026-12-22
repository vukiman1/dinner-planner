import type { ReactElement } from 'react'
import { Page } from '@/components/layout/Page'
import { IngredientShortcut } from '@/components/meal/IngredientShortcut'
import { MealCardSkeleton } from '@/components/meal/MealCardSkeleton'
import { Skeleton } from '@/components/ui/Skeleton'
import { SkeletonList } from '@/components/ui/SkeletonList'
import { PAGE_TITLES } from '@/config/page-titles'
import { useToday } from '@/hooks/useToday'
import { formatLongDate } from '@/lib/format-date'

const MEAL_COUNT = 4

export function TodaySkeleton(): ReactElement {
  const today = useToday()

  return (
    <Page
      title={PAGE_TITLES.today}
      eyebrow={formatLongDate(today)}
      action={<Skeleton className="h-9 w-28 shrink-0 rounded-full" />}
    >
      <SkeletonList count={MEAL_COUNT} className="flex flex-col gap-3">
        <MealCardSkeleton />
      </SkeletonList>
      <IngredientShortcut />
    </Page>
  )
}

import { useLayoutEffect } from 'react'
import type { ReactElement } from 'react'
import { matchPath } from 'react-router-dom'
import { DishSkeleton } from '@/components/skeleton/DishSkeleton'
import { IngredientsSkeleton } from '@/components/skeleton/IngredientsSkeleton'
import { LibrarySkeleton } from '@/components/skeleton/LibrarySkeleton'
import { MealSkeleton } from '@/components/skeleton/MealSkeleton'
import { NewDishSkeleton } from '@/components/skeleton/NewDishSkeleton'
import { TodaySkeleton } from '@/components/skeleton/TodaySkeleton'
import { WeekSkeleton } from '@/components/skeleton/WeekSkeleton'
import { ROUTE_PATHS } from '@/config/route-paths'
import { isIsoDate, parseIsoDate } from '@/lib/iso-date'

interface PageSkeletonProps {
  readonly pathname: string
}

export function PageSkeleton({ pathname }: PageSkeletonProps): ReactElement {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <p role="status" className="sr-only">
        Đang tải...
      </p>
      {renderSkeleton(pathname)}
    </>
  )
}

function renderSkeleton(pathname: string): ReactElement | null {
  const plannedDate = matchPath(ROUTE_PATHS.plannedMeal, pathname)?.params.date

  if (matchPath(ROUTE_PATHS.today, pathname)) return <TodaySkeleton />
  if (matchPath(ROUTE_PATHS.meal, pathname)) return <MealSkeleton date={new Date()} />
  if (matchPath(ROUTE_PATHS.ingredients, pathname)) return <IngredientsSkeleton />
  if (matchPath(ROUTE_PATHS.week, pathname)) return <WeekSkeleton />
  if (matchPath(ROUTE_PATHS.library, pathname)) return <LibrarySkeleton />
  if (isIsoDate(plannedDate)) return <MealSkeleton date={parseIsoDate(plannedDate)} />
  if (matchPath(ROUTE_PATHS.newDish, pathname)) return <NewDishSkeleton />
  if (matchPath(ROUTE_PATHS.dish, pathname)) return <DishSkeleton />
  return null
}

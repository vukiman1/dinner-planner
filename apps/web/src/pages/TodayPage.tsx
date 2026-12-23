import { ArrowsLeftRightIcon, CookingPotIcon } from '@phosphor-icons/react'
import clsx from 'clsx'
import type { ReactElement } from 'react'
import { generatePath, useLoaderData } from 'react-router-dom'
import { Page } from '@/components/layout/Page'
import { IngredientShortcut } from '@/components/meal/IngredientShortcut'
import { MealCard } from '@/components/meal/MealCard'
import { MealList } from '@/components/meal/MealList'
import { MealSearch } from '@/components/meal/MealSearch'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { EmptyState } from '@/components/ui/EmptyState'
import { GlassButton } from '@/components/ui/GlassButton'
import { Section } from '@/components/ui/Section'
import { ICON_SIZES } from '@/config/icon-sizes'
import { PAGE_TITLES } from '@/config/page-titles'
import { ROUTE_PATHS } from '@/config/route-paths'
import { useMealShuffle } from '@/hooks/useMealShuffle'
import { useReloadOnNewDay } from '@/hooks/useReloadOnNewDay'
import { arrangeTodayMeals } from '@/lib/arrange-today-meals'
import type { TodayMeals } from '@/lib/arrange-today-meals'
import { formatLongDate } from '@/lib/format-date'
import { parseIsoDate } from '@/lib/iso-date'
import { preloadPhotos } from '@/lib/preload-photos'
import type { loadToday } from '@/loaders/today.loader'

const PRELOADED_MEAL_COUNT = 5

export function TodayPage(): ReactElement {
  const { date, dishes, plannedDishIds } = useLoaderData<typeof loadToday>()
  const { shuffleCount, isSearching, hasNewMeals, startSearch } = useMealShuffle()
  useReloadOnNewDay(date)

  const { plannedDishes, topMeals, moreMeals } = arrangeMeals(shuffleCount)
  const hasPlannedMeal = plannedDishes.length > 0
  const hasSuggestions = topMeals.length + moreMeals.length > 0
  const longDate = formatLongDate(parseIsoDate(date))

  function arrangeMeals(count: number): TodayMeals {
    return arrangeTodayMeals(dishes, plannedDishIds, `${date}:${count}`)
  }

  function findNewMeals(): void {
    const nextMeals = arrangeMeals(shuffleCount + 1)
    const firstMeals = [...nextMeals.topMeals, ...nextMeals.moreMeals].slice(0, PRELOADED_MEAL_COUNT)
    preloadPhotos(firstMeals.map(({ main }) => main))
    startSearch()
  }

  if (!hasPlannedMeal && !hasSuggestions) {
    return (
      <Page title={PAGE_TITLES.today} eyebrow={longDate}>
        <EmptyState
          icon={CookingPotIcon}
          title="Chưa có bữa nào để gợi ý"
          description="Thêm vài món chính bạn nấu được để bắt đầu nhé."
          action={<ButtonLink to={ROUTE_PATHS.newDish}>Thêm món</ButtonLink>}
        />
      </Page>
    )
  }

  const shuffleButton = hasSuggestions && (
    <GlassButton onClick={findNewMeals}>
      Gợi ý khác
      <ArrowsLeftRightIcon
        aria-hidden
        size={ICON_SIZES.small}
        className={clsx(isSearching && 'motion-safe:animate-spin')}
      />
    </GlassButton>
  )

  return (
    <Page title={PAGE_TITLES.today} eyebrow={longDate} action={shuffleButton}>
      {hasPlannedMeal && (
        <div className="mb-5">
          <Section title="Bữa đã lên lịch">
            <MealCard dishes={plannedDishes} to={generatePath(ROUTE_PATHS.plannedMeal, { date })} />
          </Section>
        </div>
      )}
      {isSearching ? (
        <MealSearch />
      ) : (
        <div
          key={shuffleCount}
          className={clsx('flex flex-col gap-3', hasNewMeals && 'magic-reveal')}
        >
          {topMeals.length > 0 && (
            <section>
              <h2 className="sr-only">Gợi ý hôm nay</h2>
              <MealList meals={topMeals} />
            </section>
          )}
          {moreMeals.length > 0 && (
            <Section title="Thêm gợi ý cho bạn">
              <MealList meals={moreMeals} />
            </Section>
          )}
        </div>
      )}
      <IngredientShortcut />
    </Page>
  )
}

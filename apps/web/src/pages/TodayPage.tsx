import { ArrowsLeftRightIcon, CookingPotIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { generatePath, useLoaderData, useSearchParams } from 'react-router-dom'
import { Page } from '@/components/layout/Page'
import { IngredientShortcut } from '@/components/meal/IngredientShortcut'
import { MealCard } from '@/components/meal/MealCard'
import { MealList } from '@/components/meal/MealList'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { EmptyState } from '@/components/ui/EmptyState'
import { GlassButton } from '@/components/ui/GlassButton'
import { Section } from '@/components/ui/Section'
import { ICON_SIZES } from '@/config/icon-sizes'
import { PAGE_TITLES } from '@/config/page-titles'
import { ROUTE_PATHS } from '@/config/route-paths'
import { useReloadOnNewDay } from '@/hooks/useReloadOnNewDay'
import { arrangeTodayMeals } from '@/lib/arrange-today-meals'
import { formatLongDate } from '@/lib/format-date'
import { parseIsoDate } from '@/lib/iso-date'
import type { loadToday } from '@/loaders/today.loader'

const SHUFFLE_PARAM = 'shuffle'

export function TodayPage(): ReactElement {
  const { date, dishes, plannedDishIds } = useLoaderData<typeof loadToday>()
  const [searchParams, setSearchParams] = useSearchParams()
  useReloadOnNewDay(date)

  const shuffleCount = Number(searchParams.get(SHUFFLE_PARAM)) || 0
  const { plannedDishes, topMeals, moreMeals } = arrangeTodayMeals(
    dishes,
    plannedDishIds,
    `${date}:${shuffleCount}`,
  )
  const hasPlannedMeal = plannedDishes.length > 0
  const hasSuggestions = topMeals.length + moreMeals.length > 0
  const longDate = formatLongDate(parseIsoDate(date))

  function shuffleMeals(): void {
    setSearchParams({ [SHUFFLE_PARAM]: String(shuffleCount + 1) }, { replace: true })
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
    <GlassButton onClick={shuffleMeals}>
      Gợi ý khác
      <ArrowsLeftRightIcon aria-hidden size={ICON_SIZES.small} />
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
      <div key={shuffleCount} className="flex flex-col gap-3 motion-safe:animate-fade-in">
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
      <IngredientShortcut />
    </Page>
  )
}

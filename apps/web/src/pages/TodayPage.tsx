import { ArrowsLeftRightIcon, CookingPotIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { useLoaderData, useSearchParams } from 'react-router-dom'
import type { fetchDishes } from '@/api/dish.api'
import { Page } from '@/components/layout/Page'
import { IngredientShortcut } from '@/components/meal/IngredientShortcut'
import { MealList } from '@/components/meal/MealList'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { EmptyState } from '@/components/ui/EmptyState'
import { Section } from '@/components/ui/Section'
import { ICON_SIZES } from '@/config/icon-sizes'
import { PAGE_TITLES } from '@/config/page-titles'
import { ROUTE_PATHS } from '@/config/route-paths'
import { useToday } from '@/hooks/useToday'
import { formatLongDate } from '@/lib/format-date'
import { suggestMeals } from '@/lib/suggest-meals'

const TOP_MEAL_COUNT = 3
const SHUFFLE_PARAM = 'shuffle'

export function TodayPage(): ReactElement {
  const today = useToday()
  const dishes = useLoaderData<typeof fetchDishes>()
  const [searchParams, setSearchParams] = useSearchParams()

  const shuffleCount = Number(searchParams.get(SHUFFLE_PARAM)) || 0
  const meals = suggestMeals(dishes, `${today.toDateString()}:${shuffleCount}`)
  const topMeals = meals.slice(0, TOP_MEAL_COUNT)
  const moreMeals = meals.slice(TOP_MEAL_COUNT)

  function shuffleMeals(): void {
    setSearchParams({ [SHUFFLE_PARAM]: String(shuffleCount + 1) }, { replace: true })
  }

  if (meals.length === 0) {
    return (
      <Page title={PAGE_TITLES.today} eyebrow={formatLongDate(today)}>
        <EmptyState
          icon={CookingPotIcon}
          title="Chưa có bữa nào để gợi ý"
          description="Thêm vài món chính bạn nấu được để bắt đầu nhé."
          action={<ButtonLink to={ROUTE_PATHS.newDish}>Thêm món</ButtonLink>}
        />
      </Page>
    )
  }

  const shuffleButton = (
    <button
      type="button"
      onClick={shuffleMeals}
      className="glass-pill relative flex h-9 shrink-0 items-center gap-1.5 px-3.5 text-xs font-semibold after:absolute after:-inset-1.5"
    >
      Gợi ý khác
      <ArrowsLeftRightIcon aria-hidden size={ICON_SIZES.small} />
    </button>
  )

  return (
    <Page title={PAGE_TITLES.today} eyebrow={formatLongDate(today)} action={shuffleButton}>
      <div key={shuffleCount} className="flex flex-col gap-3 motion-safe:animate-fade-in">
        <section>
          <h2 className="sr-only">Gợi ý hôm nay</h2>
          <MealList meals={topMeals} />
        </section>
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

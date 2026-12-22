import type { ReactElement } from 'react'
import { useLoaderData, useSearchParams } from 'react-router-dom'
import { DishRow } from '@/components/dish/DishRow'
import { IngredientList } from '@/components/dish/IngredientList'
import { Page } from '@/components/layout/Page'
import { DishSwapSheet } from '@/components/meal/DishSwapSheet'
import { SwapButton } from '@/components/meal/SwapButton'
import { Section } from '@/components/ui/Section'
import { PAGE_TITLES } from '@/config/page-titles'
import { ROUTE_PATHS } from '@/config/route-paths'
import { useDishSwap } from '@/hooks/useDishSwap'
import { useToday } from '@/hooks/useToday'
import { findDishesByIds } from '@/lib/find-dishes-by-ids'
import { formatLongDate } from '@/lib/format-date'
import { readMealDishIds } from '@/lib/meal-url'
import { mergeIngredients } from '@/lib/merge-ingredients'
import { sumCalories } from '@/lib/sum-calories'
import type { loadDishesForMeal } from '@/loaders/meal.loader'

export function MealPage(): ReactElement {
  const today = useToday()
  const [searchParams] = useSearchParams()
  const allDishes = useLoaderData<typeof loadDishesForMeal>()

  const mealDishes = findDishesByIds(allDishes, readMealDishIds(searchParams))
  const { swap, isPicking, startSwap, cancelSwap, finishSwap } = useDishSwap(mealDishes, allDishes)
  const calories = sumCalories(mealDishes)
  const ingredients = mergeIngredients(mealDishes.flatMap((dish) => dish.ingredients))

  const date = formatLongDate(today)
  const eyebrow = calories === null ? date : `${date} · ~${calories} kcal`

  return (
    <Page title={PAGE_TITLES.meal} eyebrow={eyebrow} backFallbackPath={ROUTE_PATHS.today}>
      <div className="flex flex-col gap-3">
        <ul className="flex flex-col gap-3">
          {mealDishes.map((dish) => (
            <li key={dish.id}>
              <DishRow
                dish={dish}
                action={<SwapButton dishName={dish.name} onClick={() => startSwap(dish)} />}
              />
            </li>
          ))}
        </ul>
        {ingredients.length > 0 && (
          <Section title="Nguyên liệu cần có">
            <IngredientList ingredients={ingredients} />
          </Section>
        )}
      </div>
      <DishSwapSheet
        swap={swap}
        isOpen={isPicking}
        onClose={cancelSwap}
        onPick={finishSwap}
      />
    </Page>
  )
}

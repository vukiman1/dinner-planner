import type { Dish } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { DishRow } from '@/components/dish/DishRow'
import { IngredientList } from '@/components/dish/IngredientList'
import { Page } from '@/components/layout/Page'
import { DishSwapSheet } from '@/components/meal/DishSwapSheet'
import { SwapButton } from '@/components/meal/SwapButton'
import { Section } from '@/components/ui/Section'
import { PAGE_TITLES } from '@/config/page-titles'
import { useDishSwap } from '@/hooks/useDishSwap'
import { findDishesByIds } from '@/lib/find-dishes-by-ids'
import { formatLongDate } from '@/lib/format-date'
import { mergeIngredients } from '@/lib/merge-ingredients'
import { sumCalories } from '@/lib/sum-calories'

interface MealViewProps {
  readonly date: Date
  readonly dishIds: readonly string[]
  readonly allDishes: readonly Dish[]
  readonly backFallbackPath: string
  readonly onChangeDishes: (dishIds: readonly string[]) => void
}

export function MealView({
  date,
  dishIds,
  allDishes,
  backFallbackPath,
  onChangeDishes,
}: MealViewProps): ReactElement {
  const dishes = findDishesByIds(allDishes, dishIds)
  const { sheet, startSwap, finishSwap } = useDishSwap(dishes, allDishes, onChangeDishes)
  const calories = sumCalories(dishes)
  const ingredients = mergeIngredients(dishes.flatMap((dish) => dish.ingredients))

  const longDate = formatLongDate(date)
  const eyebrow = calories === null ? longDate : `${longDate} · ~${calories} kcal`

  return (
    <Page title={PAGE_TITLES.meal} eyebrow={eyebrow} backFallbackPath={backFallbackPath}>
      <div className="flex flex-col gap-3">
        <ul className="flex flex-col gap-3">
          {dishes.map((dish) => (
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
      <DishSwapSheet sheet={sheet} onPick={finishSwap} />
    </Page>
  )
}

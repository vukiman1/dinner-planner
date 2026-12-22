import type { ReactElement } from 'react'
import { useLoaderData } from 'react-router-dom'
import { DishRow } from '@/components/dish/DishRow'
import { IngredientList } from '@/components/dish/IngredientList'
import { Page } from '@/components/layout/Page'
import { Section } from '@/components/ui/Section'
import { PAGE_TITLES } from '@/config/page-titles'
import { ROUTE_PATHS } from '@/config/route-paths'
import { useToday } from '@/hooks/useToday'
import { formatLongDate } from '@/lib/format-date'
import { mergeIngredients } from '@/lib/merge-ingredients'
import { sumCalories } from '@/lib/sum-calories'
import type { loadMealDishes } from '@/loaders/meal.loader'

export function MealPage(): ReactElement {
  const today = useToday()
  const dishes = useLoaderData<typeof loadMealDishes>()
  const calories = sumCalories(dishes)
  const ingredients = mergeIngredients(dishes.flatMap((dish) => dish.ingredients))

  const date = formatLongDate(today)
  const eyebrow = calories === null ? date : `${date} · ~${calories} kcal`

  return (
    <Page title={PAGE_TITLES.meal} eyebrow={eyebrow} backFallbackPath={ROUTE_PATHS.today}>
      <div className="flex flex-col gap-3">
        <ul className="flex flex-col gap-3">
          {dishes.map((dish) => (
            <li key={dish.id}>
              <DishRow dish={dish} />
            </li>
          ))}
        </ul>
        {ingredients.length > 0 && (
          <Section title="Nguyên liệu cần có">
            <IngredientList ingredients={ingredients} />
          </Section>
        )}
      </div>
    </Page>
  )
}

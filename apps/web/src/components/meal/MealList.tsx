import type { ReactElement } from 'react'
import { MealCard } from '@/components/meal/MealCard'
import { getMealUrl } from '@/lib/meal-url'
import type { Meal } from '@/lib/suggest-meals'

interface MealListProps {
  readonly meals: readonly Meal[]
}

export function MealList({ meals }: MealListProps): ReactElement {
  return (
    <ul className="reveal-list flex flex-col gap-3">
      {meals.map(({ main, sides }) => {
        const dishes = [main, ...sides]
        return (
          <li key={main.id}>
            <MealCard dishes={dishes} to={getMealUrl(dishes.map(({ id }) => id))} />
          </li>
        )
      })}
    </ul>
  )
}

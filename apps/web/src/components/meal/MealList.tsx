import type { ReactElement } from 'react'
import { MealCard } from '@/components/meal/MealCard'
import type { Meal } from '@/lib/suggest-meals'

interface MealListProps {
  readonly meals: readonly Meal[]
}

export function MealList({ meals }: MealListProps): ReactElement {
  return (
    <ul className="flex flex-col gap-3">
      {meals.map((meal) => (
        <li key={meal.main.id}>
          <MealCard meal={meal} />
        </li>
      ))}
    </ul>
  )
}

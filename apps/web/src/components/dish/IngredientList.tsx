import type { DishIngredient } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { formatQuantity } from '@/lib/format-quantity'

interface IngredientListProps {
  readonly ingredients: readonly DishIngredient[]
}

export function IngredientList({ ingredients }: IngredientListProps): ReactElement {
  return (
    <ul className="glass-card flex flex-col gap-3 rounded-3xl p-4.5 text-[0.9375rem]">
      {ingredients.map(({ name, quantity, unit }, index) => (
        <li key={`${index}-${name}`} className="flex justify-between gap-4">
          <span className="font-medium">{name}</span>
          <span className="shrink-0 text-ink-soft">{formatQuantity(quantity, unit)}</span>
        </li>
      ))}
    </ul>
  )
}

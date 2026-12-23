import type { ReactElement } from 'react'
import { formatAmounts } from '@/lib/format-amounts'
import type { MergedIngredient } from '@/lib/merge-ingredients'

interface IngredientListProps {
  readonly ingredients: readonly MergedIngredient[]
}

export function IngredientList({ ingredients }: IngredientListProps): ReactElement {
  return (
    <ul className="glass-card flex flex-col gap-3 rounded-3xl p-4.5 text-[0.9375rem]">
      {ingredients.map(({ name, amounts }) => (
        <li key={name} className="flex justify-between gap-4">
          <span className="font-medium">{name}</span>
          <span className="text-right text-ink-soft">{formatAmounts(amounts)}</span>
        </li>
      ))}
    </ul>
  )
}

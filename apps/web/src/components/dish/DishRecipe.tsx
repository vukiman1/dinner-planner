import type { Dish } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { Section } from '@/components/ui/Section'
import { formatQuantity } from '@/lib/format-quantity'

interface DishRecipeProps {
  readonly dish: Dish
}

export function DishRecipe({ dish }: DishRecipeProps): ReactElement {
  return (
    <div className="mt-8 flex flex-col gap-8">
      <Section title="Nguyên liệu">
        {dish.ingredients.length === 0 && (
          <p className="text-ink-soft">Món này chưa ghi nguyên liệu.</p>
        )}
        <ul>
          {dish.ingredients.map(({ name, quantity, unit }, index) => (
            <li
              key={`${index}-${name}`}
              className="flex justify-between gap-4 border-b border-line py-3"
            >
              <span>{name}</span>
              <span className="shrink-0 text-ink-soft">{formatQuantity(quantity, unit)}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Cách làm">
        {dish.steps.length === 0 && <p className="text-ink-soft">Món này chưa ghi cách làm.</p>}
        <ol className="space-y-4">
          {dish.steps.map((step, index) => (
            <li key={`${index}-${step}`} className="flex gap-3 text-lg">
              <span className="font-semibold text-brand">{index + 1}</span>
              <p className="whitespace-pre-line">{step}</p>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  )
}

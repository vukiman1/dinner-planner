import type { Dish } from '@dinner-planner/shared/dish'
import { ClockIcon, FireIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { DISH_KIND_LABELS } from '@/config/dish-labels'
import { ICON_SIZES } from '@/config/icon-sizes'
import { formatMinutes } from '@/lib/format-minutes'
import { sumCalories } from '@/lib/sum-calories'

interface DishFactsProps {
  readonly dish: Dish
}

export function DishFacts({ dish }: DishFactsProps): ReactElement {
  const calories = sumCalories([dish])

  return (
    <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      <li className="rounded-full border border-white/85 bg-glass px-3.5 py-1.5 font-semibold">
        {DISH_KIND_LABELS[dish.kind]}
      </li>
      <li className="flex items-center gap-1.5">
        <ClockIcon aria-hidden size={ICON_SIZES.small} />
        {formatMinutes(dish.cookingMinutes)}
      </li>
      {calories !== null && (
        <li className="flex items-center gap-1.5">
          <FireIcon aria-hidden size={ICON_SIZES.small} />~{calories} kcal
        </li>
      )}
    </ul>
  )
}

import { DishStatus } from '@dinner-planner/shared/dish'
import type { Dish } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import {
  DISH_KIND_LABELS,
  DISH_STATUS_LABELS,
  DISH_TAG_LABELS,
  GOOD_NEXT_DAY_LABEL,
} from '@/config/dish-labels'

interface DishLabelsProps {
  readonly dish: Dish
}

export function DishLabels({ dish }: DishLabelsProps): ReactElement {
  const labels = [
    DISH_KIND_LABELS[dish.kind],
    dish.status === DishStatus.WantToTry && DISH_STATUS_LABELS[dish.status],
    ...dish.tags.map((tag) => DISH_TAG_LABELS[tag]),
    dish.isGoodNextDay && GOOD_NEXT_DAY_LABEL,
  ].filter((label) => label !== false)

  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {labels.map((label) => (
        <li key={label} className="rounded-full bg-brand-soft px-3 py-1 text-sm text-brand">
          {label}
        </li>
      ))}
    </ul>
  )
}

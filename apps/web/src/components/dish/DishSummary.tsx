import type { Dish } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { DishPhoto } from '@/components/dish/DishPhoto'
import { formatMinutes } from '@/lib/format-minutes'

interface DishSummaryProps {
  readonly dish: Dish
  readonly detail?: string
}

export function DishSummary({
  dish,
  detail = formatMinutes(dish.cookingMinutes),
}: DishSummaryProps): ReactElement {
  return (
    <>
      <span className="block size-18 shrink-0 overflow-hidden rounded-2xl">
        <DishPhoto dish={dish} />
      </span>
      <span className="min-w-0 wrap-break-word">
        <span className="block font-semibold">{dish.name}</span>
        <span className="mt-0.5 block text-[0.8125rem] text-ink-soft">{detail}</span>
      </span>
    </>
  )
}

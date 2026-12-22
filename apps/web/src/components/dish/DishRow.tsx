import type { Dish } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { generatePath, Link } from 'react-router-dom'
import { DishPhoto } from '@/components/dish/DishPhoto'
import { ROUTE_PATHS } from '@/config/route-paths'
import { formatMinutes } from '@/lib/format-minutes'

interface DishRowProps {
  readonly dish: Dish
}

export function DishRow({ dish }: DishRowProps): ReactElement {
  return (
    <Link
      to={generatePath(ROUTE_PATHS.dish, { dishId: dish.id })}
      className="glass-card flex items-center gap-3 rounded-3xl p-2 pr-3.5 pressable"
    >
      <div className="size-18 shrink-0 overflow-hidden rounded-2xl">
        <DishPhoto dish={dish} />
      </div>
      <div className="min-w-0 wrap-break-word">
        <h2 className="font-semibold">{dish.name}</h2>
        <p className="mt-0.5 text-[0.8125rem] text-ink-soft">{formatMinutes(dish.cookingMinutes)}</p>
      </div>
    </Link>
  )
}

import type { Dish } from '@dinner-planner/shared/dish'
import { ClockIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { generatePath, Link } from 'react-router-dom'
import { DishPhoto } from '@/components/dish/DishPhoto'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ROUTE_PATHS } from '@/config/route-paths'
import { formatMinutes } from '@/lib/format-minutes'

interface DishCardProps {
  readonly dish: Dish
}

export function DishCard({ dish }: DishCardProps): ReactElement {
  return (
    <Link
      to={generatePath(ROUTE_PATHS.dish, { dishId: dish.id })}
      className="glass-card block h-full rounded-3xl p-1.5 pb-3 pressable"
    >
      <div className="h-24 overflow-hidden rounded-[1.125rem]">
        <DishPhoto dish={dish} />
      </div>
      <div className="mt-2 px-2">
        <h2 className="text-[0.9375rem] leading-tight font-semibold wrap-break-word">{dish.name}</h2>
        <p className="mt-1 flex items-center gap-1.5 text-[0.8125rem] leading-tight text-ink-soft">
          <ClockIcon aria-hidden size={ICON_SIZES.small} />
          {formatMinutes(dish.cookingMinutes)}
        </p>
      </div>
    </Link>
  )
}

import type { Dish } from '@dinner-planner/shared/dish'
import type { ReactElement, ReactNode } from 'react'
import { generatePath, Link } from 'react-router-dom'
import { DishSummary } from '@/components/dish/DishSummary'
import { ROUTE_PATHS } from '@/config/route-paths'

interface DishRowProps {
  readonly dish: Dish
  readonly detail?: string
  readonly action?: ReactNode
}

export function DishRow({ dish, detail, action }: DishRowProps): ReactElement {
  return (
    <div className="dish-row">
      <Link
        to={generatePath(ROUTE_PATHS.dish, { dishId: dish.id })}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl pressable"
      >
        <DishSummary dish={dish} detail={detail} />
      </Link>
      {action}
    </div>
  )
}

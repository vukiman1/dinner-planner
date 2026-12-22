import type { Dish } from '@dinner-planner/shared/dish'
import { ClockIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { generatePath, Link } from 'react-router-dom'
import { DishPhoto } from '@/components/dish/DishPhoto'
import { FavoriteButton } from '@/components/dish/FavoriteButton'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ROUTE_PATHS } from '@/config/route-paths'
import { formatMinutes } from '@/lib/format-minutes'

interface DishCardProps {
  readonly dish: Dish
}

export function DishCard({ dish }: DishCardProps): ReactElement {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-line">
      <Link to={generatePath(ROUTE_PATHS.dish, { dishId: dish.id })} className="block">
        <div className="aspect-4/3">
          <DishPhoto dish={dish} />
        </div>
        <div className="p-3">
          <h2 className="font-semibold wrap-break-word">{dish.name}</h2>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
            <ClockIcon aria-hidden size={ICON_SIZES.small} />
            {formatMinutes(dish.cookingMinutes)}
          </p>
        </div>
      </Link>
      <div className="absolute top-1.5 right-1.5">
        <FavoriteButton dish={dish} />
      </div>
    </article>
  )
}

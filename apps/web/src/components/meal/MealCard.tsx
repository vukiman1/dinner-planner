import type { Dish } from '@dinner-planner/shared/dish'
import { ClockIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { DishPhoto } from '@/components/dish/DishPhoto'
import { ICON_SIZES } from '@/config/icon-sizes'
import { formatMinutes } from '@/lib/format-minutes'
import { getLongestCookingMinutes } from '@/lib/get-longest-cooking-minutes'

interface MealCardProps {
  readonly dishes: readonly Dish[]
  readonly to: string
}

export function MealCard({ dishes, to }: MealCardProps): ReactElement {
  const [leadDish, ...otherDishes] = dishes

  return (
    <Link
      to={to}
      className="glass-card flex items-center gap-3 rounded-[1.625rem] p-1.5 pressable"
    >
      <div className="h-27 w-[37%] max-w-32.5 shrink-0 overflow-hidden rounded-[1.25rem]">
        <DishPhoto dish={leadDish} />
      </div>
      <div className="min-w-0 pr-2 text-[1.0625rem] leading-snug wrap-break-word">
        <h3 className="font-bold">{leadDish.name}</h3>
        {otherDishes.map(({ id, name }) => (
          <p key={id} className="font-semibold">
            {name}
          </p>
        ))}
        <p className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] font-medium">
          <ClockIcon aria-hidden size={ICON_SIZES.small} />
          {formatMinutes(getLongestCookingMinutes(dishes))}
        </p>
      </div>
    </Link>
  )
}

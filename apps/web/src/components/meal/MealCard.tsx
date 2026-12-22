import { ClockIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { DishPhoto } from '@/components/dish/DishPhoto'
import { ICON_SIZES } from '@/config/icon-sizes'
import { formatMinutes } from '@/lib/format-minutes'
import { getMealUrl } from '@/lib/meal-url'
import type { Meal } from '@/lib/suggest-meals'

interface MealCardProps {
  readonly meal: Meal
}

export function MealCard({ meal: { main, sides, cookingMinutes } }: MealCardProps): ReactElement {
  return (
    <Link
      to={getMealUrl([main, ...sides].map(({ id }) => id))}
      className="glass-card flex items-center gap-3 rounded-[1.625rem] p-1.5 pressable"
    >
      <div className="h-27 w-[37%] max-w-32.5 shrink-0 overflow-hidden rounded-[1.25rem]">
        <DishPhoto dish={main} />
      </div>
      <div className="min-w-0 pr-2 text-[1.0625rem] leading-snug wrap-break-word">
        <h3 className="font-bold">{main.name}</h3>
        {sides.map(({ id, name }) => (
          <p key={id} className="font-semibold">
            {name}
          </p>
        ))}
        <p className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] font-medium">
          <ClockIcon aria-hidden size={ICON_SIZES.small} />
          {formatMinutes(cookingMinutes)}
        </p>
      </div>
    </Link>
  )
}

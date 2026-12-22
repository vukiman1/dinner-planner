import type { Dish } from '@dinner-planner/shared/dish'
import { ClockIcon, FireIcon, UsersIcon } from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'
import { formatMinutes } from '@/lib/format-minutes'

interface DishFact {
  readonly icon: Icon
  readonly text: string
}

interface DishFactsProps {
  readonly dish: Dish
}

export function DishFacts({ dish }: DishFactsProps): ReactElement {
  const facts: DishFact[] = [
    { icon: ClockIcon, text: formatMinutes(dish.cookingMinutes) },
    { icon: UsersIcon, text: `${dish.servings} phần` },
  ]
  if (dish.nutritionPerServing) {
    const calories = Math.round(dish.nutritionPerServing.calories)
    facts.push({ icon: FireIcon, text: `~${calories} kcal/phần` })
  }

  return (
    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-ink-soft">
      {facts.map(({ icon: FactIcon, text }) => (
        <li key={text} className="flex items-center gap-1.5">
          <FactIcon aria-hidden size={ICON_SIZES.medium} />
          {text}
        </li>
      ))}
    </ul>
  )
}

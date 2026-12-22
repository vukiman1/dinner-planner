import type { Dish } from '@dinner-planner/shared/dish'
import { CookingPotIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

interface DishPhotoProps {
  readonly dish: Dish
}

export function DishPhoto({ dish }: DishPhotoProps): ReactElement {
  if (!dish.photoUrl) {
    return (
      <div className="flex size-full items-center justify-center bg-brand-soft text-brand">
        <CookingPotIcon aria-hidden size={ICON_SIZES.large} />
      </div>
    )
  }
  return <img src={dish.photoUrl} alt={dish.name} className="size-full object-cover" />
}

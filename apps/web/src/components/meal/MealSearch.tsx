import { CarrotIcon, CookingPotIcon, EggIcon, LeafIcon, PepperIcon } from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import clsx from 'clsx'
import type { ReactElement } from 'react'
import { MealCardSkeleton } from '@/components/meal/MealCardSkeleton'
import { SkeletonList } from '@/components/ui/SkeletonList'
import { ICON_SIZES } from '@/config/icon-sizes'

const SKELETON_COUNT = 3

interface DroppingIngredient {
  readonly icon: Icon
  readonly className: string
}

const DROPPING_INGREDIENTS: readonly DroppingIngredient[] = [
  { icon: CarrotIcon, className: 'text-orange-500 [--drop-from-x:-4rem]' },
  { icon: EggIcon, className: 'text-amber-400 [--drop-from-x:3.5rem] [animation-delay:200ms]!' },
  { icon: LeafIcon, className: 'text-brand [--drop-from-x:-1.75rem] [animation-delay:400ms]!' },
  { icon: PepperIcon, className: 'text-danger [--drop-from-x:1.5rem] [animation-delay:600ms]!' },
]

export function MealSearch(): ReactElement {
  return (
    <div className="flex flex-col gap-3 motion-safe:animate-fade-in">
      <div
        role="status"
        className="glass-card flex h-56 flex-col items-center justify-end gap-3 rounded-[1.625rem] pb-6"
      >
        <div aria-hidden className="relative flex justify-center">
          {DROPPING_INGREDIENTS.map(({ icon: IngredientIcon, className }) => (
            <IngredientIcon
              key={className}
              weight="fill"
              size={ICON_SIZES.large}
              className={clsx(
                'absolute top-0 motion-safe:animate-ingredient-drop motion-reduce:hidden',
                className,
              )}
            />
          ))}
          <CookingPotIcon
            weight="duotone"
            size={ICON_SIZES.illustration}
            className="relative text-brand motion-safe:animate-pot-shake"
          />
        </div>
        <p className="font-semibold">Đang tìm món phù hợp...</p>
      </div>
      <SkeletonList count={SKELETON_COUNT} className="flex flex-col gap-3">
        <MealCardSkeleton />
      </SkeletonList>
    </div>
  )
}

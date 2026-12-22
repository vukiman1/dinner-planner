import type { Dish } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { DishPicker } from '@/components/dish/DishPicker'
import { Sheet } from '@/components/ui/Sheet'
import type { DishSwap } from '@/hooks/useDishSwap'

interface DishSwapSheetProps {
  readonly swap: DishSwap | null
  readonly isOpen: boolean
  readonly onClose: () => void
  readonly onPick: (dish: Dish) => void
}

export function DishSwapSheet({
  swap,
  isOpen,
  onClose,
  onPick,
}: DishSwapSheetProps): ReactElement | null {
  if (!swap) return null

  return (
    <Sheet isOpen={isOpen} title={`Đổi ${swap.replacedDish.name}`} onClose={onClose}>
      <DishPicker
        key={swap.id}
        dishes={swap.candidates}
        initialKind={swap.replacedDish.kind}
        onPick={onPick}
      />
    </Sheet>
  )
}

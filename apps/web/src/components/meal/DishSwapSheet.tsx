import type { Dish } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { DishPicker } from '@/components/dish/DishPicker'
import { Sheet } from '@/components/ui/Sheet'
import type { DishSwap } from '@/hooks/useDishSwap'
import type { SheetState } from '@/hooks/useSheet'

interface DishSwapSheetProps {
  readonly sheet: SheetState<DishSwap>
  readonly onPick: (dish: Dish) => void
}

export function DishSwapSheet({ sheet, onPick }: DishSwapSheetProps): ReactElement | null {
  if (!sheet.content) return null
  const { replacedDish, candidates } = sheet.content.value

  return (
    <Sheet isOpen={sheet.isOpen} title={`Đổi ${replacedDish.name}`} onClose={sheet.close}>
      <DishPicker
        key={sheet.content.key}
        dishes={candidates}
        initialKind={replacedDish.kind}
        onPick={onPick}
      />
    </Sheet>
  )
}

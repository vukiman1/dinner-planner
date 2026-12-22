import type { Dish } from '@dinner-planner/shared/dish'
import type { MealPlanChange } from '@dinner-planner/shared/planned-meal'
import type { ReactElement } from 'react'
import { Sheet } from '@/components/ui/Sheet'
import { MealPlanEditor } from '@/components/week/MealPlanEditor'
import type { SheetState } from '@/hooks/useSheet'
import { formatWeekday } from '@/lib/format-date'
import { parseIsoDate } from '@/lib/iso-date'

interface MealPlanSheetProps {
  readonly sheet: SheetState<MealPlanChange>
  readonly dishes: readonly Dish[]
  readonly onSave: (change: MealPlanChange) => void
}

export function MealPlanSheet({ sheet, dishes, onSave }: MealPlanSheetProps): ReactElement | null {
  if (!sheet.content) return null
  const { date, dishIds } = sheet.content.value

  return (
    <Sheet
      isOpen={sheet.isOpen}
      title={`Chọn món cho ${formatWeekday(parseIsoDate(date))}`}
      onClose={sheet.close}
    >
      <MealPlanEditor
        key={sheet.content.key}
        dishes={dishes}
        plannedIds={dishIds}
        onSave={(newDishIds) => onSave({ date, dishIds: [...newDishIds] })}
      />
    </Sheet>
  )
}

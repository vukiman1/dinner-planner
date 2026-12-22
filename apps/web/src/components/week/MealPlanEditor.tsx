import type { Dish } from '@dinner-planner/shared/dish'
import { useState } from 'react'
import type { ReactElement } from 'react'
import { DishPicker } from '@/components/dish/DishPicker'
import { toggleItem } from '@/lib/toggle-item'

interface MealPlanEditorProps {
  readonly dishes: readonly Dish[]
  readonly plannedIds: readonly string[]
  readonly onSave: (dishIds: readonly string[]) => void
}

export function MealPlanEditor({ dishes, plannedIds, onSave }: MealPlanEditorProps): ReactElement {
  const [selectedIds, setSelectedIds] = useState(plannedIds)
  const plannedFirst = dishes.toSorted(
    (first, second) =>
      Number(plannedIds.includes(second.id)) - Number(plannedIds.includes(first.id)),
  )
  const isClearing = plannedIds.length > 0 && selectedIds.length === 0

  return (
    <>
      <DishPicker
        dishes={plannedFirst}
        selectedIds={selectedIds}
        onPick={({ id }) => setSelectedIds((current) => toggleItem(current, id))}
      />
      <div className="shrink-0 pb-safe-bottom">
        <button
          type="button"
          disabled={selectedIds.length === 0 && !isClearing}
          onClick={() => onSave(selectedIds)}
          className="button-primary w-full"
        >
          {isClearing ? 'Bỏ bữa này' : `Lưu bữa (${selectedIds.length} món)`}
        </button>
      </div>
    </>
  )
}

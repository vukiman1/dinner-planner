import { DishKind } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { ChipRow } from '@/components/ui/ChipRow'
import { ToggleChip } from '@/components/ui/ToggleChip'
import { DISH_KIND_LABELS } from '@/config/dish-labels'

interface DishKindFilterProps {
  readonly kind: DishKind | null
  readonly onChange: (kind: DishKind | null) => void
}

export function DishKindFilter({ kind, onChange }: DishKindFilterProps): ReactElement {
  return (
    <ChipRow>
      <ToggleChip isSelected={kind === null} onToggle={() => onChange(null)}>
        Tất cả
      </ToggleChip>
      {Object.values(DishKind).map((option) => (
        <ToggleChip key={option} isSelected={kind === option} onToggle={() => onChange(option)}>
          {DISH_KIND_LABELS[option]}
        </ToggleChip>
      ))}
    </ChipRow>
  )
}

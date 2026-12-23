import type { ReactElement } from 'react'
import { ChipRow } from '@/components/ui/ChipRow'
import { ToggleChip } from '@/components/ui/ToggleChip'
import { DISH_COLLECTIONS, DishCollectionKey } from '@/config/dish-collections'
import { ICON_SIZES } from '@/config/icon-sizes'
import { toggleItem } from '@/lib/toggle-item'

interface DishCollectionFilterProps {
  readonly selected: readonly DishCollectionKey[]
  readonly onChange: (selected: readonly DishCollectionKey[]) => void
}

export function DishCollectionFilter({
  selected,
  onChange,
}: DishCollectionFilterProps): ReactElement {
  return (
    <ChipRow>
      {Object.values(DishCollectionKey).map((key) => {
        const { icon: Icon, label } = DISH_COLLECTIONS[key]
        return (
          <ToggleChip
            key={key}
            isSelected={selected.includes(key)}
            onToggle={() => onChange(toggleItem(selected, key))}
          >
            <Icon aria-hidden size={ICON_SIZES.small} className="mr-1.5" />
            {label}
          </ToggleChip>
        )
      })}
    </ChipRow>
  )
}

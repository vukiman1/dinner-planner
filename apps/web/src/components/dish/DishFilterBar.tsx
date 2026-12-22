import { DishStatus, DishTag } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { DishKindFilter } from '@/components/dish/DishKindFilter'
import { ChipRow } from '@/components/ui/ChipRow'
import { SearchField } from '@/components/ui/SearchField'
import { ToggleChip } from '@/components/ui/ToggleChip'
import { DISH_STATUS_LABELS, DISH_TAG_LABELS } from '@/config/dish-labels'
import type { DishFilter } from '@/lib/filter-dishes'
import { toggleItem } from '@/lib/toggle-item'

interface DishFilterBarProps {
  readonly filter: DishFilter
  readonly onChange: (filter: DishFilter) => void
}

export function DishFilterBar({ filter, onChange }: DishFilterBarProps): ReactElement {
  function updateFilter(changes: Partial<DishFilter>): void {
    onChange({ ...filter, ...changes })
  }

  return (
    <div className="mb-5 space-y-3">
      <SearchField
        label="Tìm món"
        value={filter.searchText}
        onChange={(searchText) => updateFilter({ searchText })}
      />
      <DishKindFilter kind={filter.kind} onChange={(kind) => updateFilter({ kind })} />
      <ChipRow>
        <ToggleChip
          isSelected={filter.isFavoriteOnly}
          onToggle={() => updateFilter({ isFavoriteOnly: !filter.isFavoriteOnly })}
        >
          Yêu thích
        </ToggleChip>
        <ToggleChip
          isSelected={filter.isWantToTryOnly}
          onToggle={() => updateFilter({ isWantToTryOnly: !filter.isWantToTryOnly })}
        >
          {DISH_STATUS_LABELS[DishStatus.WantToTry]}
        </ToggleChip>
        {Object.values(DishTag).map((tag) => (
          <ToggleChip
            key={tag}
            isSelected={filter.tags.includes(tag)}
            onToggle={() => updateFilter({ tags: toggleItem(filter.tags, tag) })}
          >
            {DISH_TAG_LABELS[tag]}
          </ToggleChip>
        ))}
      </ChipRow>
    </div>
  )
}

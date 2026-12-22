import { DishKind, DishStatus, DishTag } from '@dinner-planner/shared/dish'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { ToggleChip } from '@/components/ui/ToggleChip'
import { DISH_KIND_LABELS, DISH_STATUS_LABELS, DISH_TAG_LABELS } from '@/config/dish-labels'
import { ICON_SIZES } from '@/config/icon-sizes'
import type { DishFilter } from '@/lib/filter-dishes'
import { toggleItem } from '@/lib/toggle-item'

const CHIP_ROW_CLASS_NAME = '-mx-5 flex gap-2 overflow-x-auto px-5 scrollbar-none'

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
      <div className="relative">
        <MagnifyingGlassIcon
          aria-hidden
          size={ICON_SIZES.medium}
          className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft"
        />
        <input
          type="search"
          aria-label="Tìm món"
          placeholder="Tìm món"
          value={filter.searchText}
          onChange={(event) => updateFilter({ searchText: event.target.value })}
          className="field-input pl-10"
        />
      </div>
      <div className={CHIP_ROW_CLASS_NAME}>
        <ToggleChip isSelected={filter.kind === null} onToggle={() => updateFilter({ kind: null })}>
          Tất cả
        </ToggleChip>
        {Object.values(DishKind).map((kind) => (
          <ToggleChip
            key={kind}
            isSelected={filter.kind === kind}
            onToggle={() => updateFilter({ kind })}
          >
            {DISH_KIND_LABELS[kind]}
          </ToggleChip>
        ))}
      </div>
      <div className={CHIP_ROW_CLASS_NAME}>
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
      </div>
    </div>
  )
}

import type { ReactElement } from 'react'
import { DishKindFilter } from '@/components/dish/DishKindFilter'
import { SearchField } from '@/components/ui/SearchField'
import type { DishFilter } from '@/lib/filter-dishes'

interface DishFilterBarProps {
  readonly filter: DishFilter
  readonly onChange: (filter: DishFilter) => void
}

export function DishFilterBar({ filter, onChange }: DishFilterBarProps): ReactElement {
  return (
    <div className="flex shrink-0 flex-col gap-3">
      <SearchField
        label="Tìm món"
        value={filter.searchText}
        onChange={(searchText) => onChange({ ...filter, searchText })}
      />
      <DishKindFilter kind={filter.kind} onChange={(kind) => onChange({ ...filter, kind })} />
    </div>
  )
}

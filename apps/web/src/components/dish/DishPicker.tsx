import type { Dish, DishKind } from '@dinner-planner/shared/dish'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import type { ReactElement } from 'react'
import { DishFilterBar } from '@/components/dish/DishFilterBar'
import { DishSummary } from '@/components/dish/DishSummary'
import { EmptyState } from '@/components/ui/EmptyState'
import { EMPTY_DISH_FILTER, filterDishes } from '@/lib/filter-dishes'
import type { DishFilter } from '@/lib/filter-dishes'

interface DishPickerProps {
  readonly dishes: readonly Dish[]
  readonly initialKind: DishKind
  readonly onPick: (dish: Dish) => void
}

export function DishPicker({ dishes, initialKind, onPick }: DishPickerProps): ReactElement {
  const [filter, setFilter] = useState<DishFilter>({ ...EMPTY_DISH_FILTER, kind: initialKind })
  const matchingDishes = filterDishes(dishes, filter)

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <DishFilterBar filter={filter} onChange={setFilter} />
      {matchingDishes.length === 0 ? (
        <EmptyState
          icon={MagnifyingGlassIcon}
          title="Không có món phù hợp"
          description="Thử chọn loại khác hoặc tìm tên khác."
        />
      ) : (
        <ul className="-mx-5 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-5 pb-safe-bottom">
          {matchingDishes.map((dish) => (
            <li key={dish.id}>
              <button
                type="button"
                onClick={() => onPick(dish)}
                className="dish-row w-full text-left pressable"
              >
                <DishSummary dish={dish} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

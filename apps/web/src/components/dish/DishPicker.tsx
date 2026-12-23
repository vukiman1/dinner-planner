import type { Dish, DishKind } from '@dinner-planner/shared/dish'
import { CheckCircleIcon, MagnifyingGlassIcon } from '@phosphor-icons/react'
import clsx from 'clsx'
import { useState } from 'react'
import type { ReactElement } from 'react'
import { DishFilterBar } from '@/components/dish/DishFilterBar'
import { DishSummary } from '@/components/dish/DishSummary'
import { EmptyState } from '@/components/ui/EmptyState'
import { ICON_SIZES } from '@/config/icon-sizes'
import { EMPTY_DISH_FILTER, filterDishes } from '@/lib/filter-dishes'
import type { DishFilter } from '@/lib/filter-dishes'

interface DishPickerProps {
  readonly dishes: readonly Dish[]
  readonly initialKind?: DishKind
  readonly selectedIds?: readonly string[]
  readonly onPick: (dish: Dish) => void
}

export function DishPicker({
  dishes,
  initialKind,
  selectedIds,
  onPick,
}: DishPickerProps): ReactElement {
  const [filter, setFilter] = useState<DishFilter>({
    ...EMPTY_DISH_FILTER,
    kind: initialKind ?? null,
  })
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
          {matchingDishes.map((dish) => {
            const isSelected = selectedIds?.includes(dish.id)
            return (
              <li key={dish.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onPick(dish)}
                  className={clsx(
                    'dish-row w-full text-left pressable',
                    isSelected && 'border-brand!',
                  )}
                >
                  <DishSummary dish={dish} />
                  {isSelected && (
                    <CheckCircleIcon
                      aria-hidden
                      weight="fill"
                      size={ICON_SIZES.large}
                      className="ml-auto shrink-0 text-brand motion-safe:animate-pop-in"
                    />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

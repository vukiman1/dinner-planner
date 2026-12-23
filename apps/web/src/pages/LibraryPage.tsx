import { BookOpenIcon, MagnifyingGlassIcon, PlusIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import type { ReactElement } from 'react'
import { useLoaderData, useSearchParams } from 'react-router-dom'
import type { getRecentDishes } from '@/api/dish.api'
import { DishCard } from '@/components/dish/DishCard'
import { DishCollectionFilter } from '@/components/dish/DishCollectionFilter'
import { DishFilterBar } from '@/components/dish/DishFilterBar'
import { Page } from '@/components/layout/Page'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { EmptyState } from '@/components/ui/EmptyState'
import { ICON_SIZES } from '@/config/icon-sizes'
import { PAGE_TITLES } from '@/config/page-titles'
import { ROUTE_PATHS } from '@/config/route-paths'
import { getCollectionParams, readCollections } from '@/lib/collection-url'
import { filterByCollections } from '@/lib/filter-by-collections'
import { EMPTY_DISH_FILTER, filterDishes } from '@/lib/filter-dishes'
import type { DishFilter } from '@/lib/filter-dishes'

export function LibraryPage(): ReactElement {
  const dishes = useLoaderData<typeof getRecentDishes>()
  const [filter, setFilter] = useState<DishFilter>(EMPTY_DISH_FILTER)
  const [searchParams, setSearchParams] = useSearchParams()
  const collections = readCollections(searchParams)
  const matchingDishes = filterDishes(filterByCollections(dishes, collections), filter)

  if (dishes.length === 0) {
    return (
      <Page title={PAGE_TITLES.library}>
        <EmptyState
          icon={BookOpenIcon}
          title="Chưa có món nào"
          description="Bắt đầu với những món bạn hay nấu nhất."
          action={<ButtonLink to={ROUTE_PATHS.newDish}>Thêm món</ButtonLink>}
        />
      </Page>
    )
  }

  const addDishLink = (
    <ButtonLink to={ROUTE_PATHS.newDish} isCompact>
      <PlusIcon aria-hidden size={ICON_SIZES.small} weight="bold" />
      Thêm món
    </ButtonLink>
  )

  return (
    <Page title={PAGE_TITLES.library} action={addDishLink}>
      <DishFilterBar filter={filter} onChange={setFilter} />
      <div className="mt-2">
        <DishCollectionFilter
          selected={collections}
          onChange={(selected) => setSearchParams(getCollectionParams(selected), { replace: true })}
        />
      </div>
      {matchingDishes.length === 0 ? (
        <EmptyState
          icon={MagnifyingGlassIcon}
          title="Không có món phù hợp"
          description="Thử bỏ bớt bộ lọc hoặc tìm tên khác."
        />
      ) : (
        <ul key={collections.join()} className="reveal-list mt-3 grid grid-cols-2 gap-3">
          {matchingDishes.map((dish) => (
            <li key={dish.id}>
              <DishCard dish={dish} />
            </li>
          ))}
        </ul>
      )}
    </Page>
  )
}

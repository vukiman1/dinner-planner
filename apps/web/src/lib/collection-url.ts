import { DishCollectionKey } from '@/config/dish-collections'
import { ROUTE_PATHS } from '@/config/route-paths'

const COLLECTION_PARAM = 'collection'

export function getCollectionParams(keys: readonly DishCollectionKey[]): URLSearchParams {
  return new URLSearchParams(keys.map((key) => [COLLECTION_PARAM, key]))
}

export function getCollectionUrl(key: DishCollectionKey): string {
  return `${ROUTE_PATHS.library}?${getCollectionParams([key])}`
}

export function readCollections(searchParams: URLSearchParams): DishCollectionKey[] {
  const values = searchParams.getAll(COLLECTION_PARAM)
  return Object.values(DishCollectionKey).filter((key) => values.includes(key))
}

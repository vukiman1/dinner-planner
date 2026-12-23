import { expect, it } from 'vitest'
import { DishCollectionKey } from '@/config/dish-collections'
import { getCollectionParams, getCollectionUrl, readCollections } from '@/lib/collection-url'

it('reads back a collection from its URL', () => {
  const { searchParams } = new URL(getCollectionUrl(DishCollectionKey.AirFryer), 'http://localhost')
  expect(readCollections(searchParams)).toEqual([DishCollectionKey.AirFryer])
})

it('reads back several collections', () => {
  const keys = [DishCollectionKey.Quick, DishCollectionKey.AirFryer]
  expect(readCollections(getCollectionParams(keys))).toEqual(keys)
})

it.each(['', 'collection=unknown'])('finds no collection in "%s"', (search) => {
  expect(readCollections(new URLSearchParams(search))).toEqual([])
})

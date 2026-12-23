import { useEffect, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'

const SHUFFLE_PARAM = 'shuffle'
const MEAL_SEARCH_MS = 1400

interface MealShuffle {
  readonly shuffleCount: number
  readonly isSearching: boolean
  readonly hasNewMeals: boolean
  readonly startSearch: () => void
}

export function useMealShuffle(): MealShuffle {
  const { key: locationKey } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchedLocationKey, setSearchedLocationKey] = useState<string | null>(null)

  const shuffleCount = Number(searchParams.get(SHUFFLE_PARAM)) || 0
  const isSearching = searchedLocationKey === locationKey

  useEffect(() => {
    if (!isSearching) return
    const timer = setTimeout(
      () => setSearchParams({ [SHUFFLE_PARAM]: String(shuffleCount + 1) }, { replace: true }),
      MEAL_SEARCH_MS,
    )
    return () => clearTimeout(timer)
  }, [isSearching, shuffleCount, setSearchParams])

  return {
    shuffleCount,
    isSearching,
    hasNewMeals: searchedLocationKey !== null && !isSearching,
    startSearch: () => setSearchedLocationKey(locationKey),
  }
}

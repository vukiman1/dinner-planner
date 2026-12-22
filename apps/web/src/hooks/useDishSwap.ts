import type { Dish } from '@dinner-planner/shared/dish'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMealUrl } from '@/lib/meal-url'
import { replaceDishId } from '@/lib/replace-dish-id'

export interface DishSwap {
  readonly id: number
  readonly replacedDish: Dish
  readonly candidates: readonly Dish[]
}

interface DishSwapControls {
  readonly swap: DishSwap | null
  readonly isPicking: boolean
  readonly startSwap: (replacedDish: Dish) => void
  readonly cancelSwap: () => void
  readonly finishSwap: (newDish: Dish) => void
}

export function useDishSwap(
  mealDishes: readonly Dish[],
  allDishes: readonly Dish[],
): DishSwapControls {
  const navigate = useNavigate()
  const [swap, setSwap] = useState<DishSwap | null>(null)
  const [isPicking, setIsPicking] = useState(false)

  function startSwap(replacedDish: Dish): void {
    const candidates = allDishes.filter((dish) => !mealDishes.includes(dish))
    setSwap({ id: (swap?.id ?? 0) + 1, replacedDish, candidates })
    setIsPicking(true)
  }

  function cancelSwap(): void {
    setIsPicking(false)
  }

  function finishSwap(newDish: Dish): void {
    if (!swap) return
    const dishIds = mealDishes.map(({ id }) => id)
    const newMealUrl = getMealUrl(replaceDishId(dishIds, swap.replacedDish.id, newDish.id))
    setIsPicking(false)
    void navigate(newMealUrl, { replace: true, preventScrollReset: true })
  }

  return { swap, isPicking, startSwap, cancelSwap, finishSwap }
}

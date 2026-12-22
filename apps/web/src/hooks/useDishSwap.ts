import type { Dish } from '@dinner-planner/shared/dish'
import { useSheet } from '@/hooks/useSheet'
import type { SheetState } from '@/hooks/useSheet'
import { replaceDishId } from '@/lib/replace-dish-id'

export interface DishSwap {
  readonly replacedDish: Dish
  readonly candidates: readonly Dish[]
}

interface DishSwapControls {
  readonly sheet: SheetState<DishSwap>
  readonly startSwap: (replacedDish: Dish) => void
  readonly finishSwap: (newDish: Dish) => void
}

export function useDishSwap(
  mealDishes: readonly Dish[],
  allDishes: readonly Dish[],
  onSwap: (dishIds: readonly string[]) => void,
): DishSwapControls {
  const sheet = useSheet<DishSwap>()

  function startSwap(replacedDish: Dish): void {
    const candidates = allDishes.filter((dish) => !mealDishes.includes(dish))
    sheet.open({ replacedDish, candidates })
  }

  function finishSwap(newDish: Dish): void {
    if (!sheet.content) return
    const dishIds = mealDishes.map(({ id }) => id)
    sheet.close()
    onSwap(replaceDishId(dishIds, sheet.content.value.replacedDish.id, newDish.id))
  }

  return { sheet, startSwap, finishSwap }
}

import type { DishIngredient } from '@dinner-planner/shared/dish'
import { normalizeIngredientName } from '@/lib/normalize-ingredient-name'

export type IngredientAmount = Pick<DishIngredient, 'quantity' | 'unit'>

export interface MergedIngredient {
  readonly name: string
  readonly amounts: readonly IngredientAmount[]
}

export function mergeIngredients(ingredients: readonly DishIngredient[]): MergedIngredient[] {
  const mergedIngredients = new Map<string, MergedIngredient>()

  for (const { name, quantity, unit } of ingredients) {
    const key = normalizeIngredientName(name)
    const existing = mergedIngredients.get(key) ?? { name, amounts: [] }
    mergedIngredients.set(key, {
      ...existing,
      amounts: addAmount(existing.amounts, { quantity, unit }),
    })
  }
  return [...mergedIngredients.values()]
}

function addAmount(
  amounts: readonly IngredientAmount[],
  added: IngredientAmount,
): readonly IngredientAmount[] {
  const sameUnitIndex = amounts.findIndex(
    ({ quantity, unit }) =>
      unit === added.unit && (quantity === null) === (added.quantity === null),
  )
  if (sameUnitIndex === -1) return [...amounts, added]
  return amounts.map((amount, index) => (index === sameUnitIndex ? sumAmounts(amount, added) : amount))
}

function sumAmounts(first: IngredientAmount, second: IngredientAmount): IngredientAmount {
  if (first.quantity === null || second.quantity === null) return first
  return { ...first, quantity: first.quantity + second.quantity }
}

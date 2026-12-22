import type { DishIngredient } from '@dinner-planner/shared/dish'
import { normalizeIngredientName } from '@/lib/normalize-ingredient-name'

export function mergeIngredients(ingredients: readonly DishIngredient[]): DishIngredient[] {
  const mergedIngredients = new Map<string, DishIngredient>()

  for (const ingredient of ingredients) {
    const key = getMergeKey(ingredient)
    const existing = mergedIngredients.get(key)
    mergedIngredients.set(key, existing ? addQuantity(existing, ingredient) : ingredient)
  }
  return [...mergedIngredients.values()]
}

function getMergeKey({ name, quantity, unit }: DishIngredient): string {
  return JSON.stringify([normalizeIngredientName(name), unit, quantity === null])
}

function addQuantity(existing: DishIngredient, added: DishIngredient): DishIngredient {
  if (existing.quantity === null || added.quantity === null) return existing
  return { ...existing, quantity: existing.quantity + added.quantity }
}

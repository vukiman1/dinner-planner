import { PANTRY_STAPLES, SEASONINGS } from '@/config/pantry-staples'
import { normalizeIngredientName } from '@/lib/normalize-ingredient-name'

const SEASONING_KEYS: ReadonlySet<string> = new Set(SEASONINGS.map(normalizeIngredientName))
const STAPLE_KEYS: ReadonlySet<string> = new Set(PANTRY_STAPLES.map(normalizeIngredientName))

export function isSeasoning(name: string): boolean {
  return SEASONING_KEYS.has(normalizeIngredientName(name))
}

export function isPantryStaple(name: string): boolean {
  return STAPLE_KEYS.has(normalizeIngredientName(name))
}

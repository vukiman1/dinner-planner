import { formatQuantity } from '@/lib/format-quantity'
import type { IngredientAmount } from '@/lib/merge-ingredients'

export function formatAmounts(amounts: readonly IngredientAmount[]): string {
  return amounts
    .map(({ quantity, unit }) => formatQuantity(quantity, unit))
    .filter((amount) => amount !== '')
    .join(' + ')
}

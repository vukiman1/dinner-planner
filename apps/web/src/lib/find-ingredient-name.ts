import { normalizeIngredientName } from '@/lib/normalize-ingredient-name'
import { removeDiacritics } from '@/lib/remove-diacritics'

export function findIngredientName(
  knownNames: readonly string[],
  text: string,
): string | undefined {
  const key = normalizeIngredientName(text)
  const plainKey = removeDiacritics(key)

  return (
    knownNames.find((name) => normalizeIngredientName(name) === key) ??
    knownNames.find((name) => removeDiacritics(name) === plainKey)
  )
}

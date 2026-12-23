import type { Dish } from '@dinner-planner/shared/dish'

export function collectIngredientNames(dishes: readonly Dish[]): string[] {
  const useCounts = new Map<string, number>()
  for (const { name } of dishes.flatMap(({ ingredients }) => ingredients)) {
    useCounts.set(name, (useCounts.get(name) ?? 0) + 1)
  }

  return [...useCounts.keys()].toSorted(
    (first, second) => (useCounts.get(second) ?? 0) - (useCounts.get(first) ?? 0),
  )
}

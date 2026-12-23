export function alternatePreferred<Item>(
  items: readonly Item[],
  isPreferred: (item: Item) => boolean,
): Item[] {
  const preferred = items.filter(isPreferred)
  const others = items.filter((item) => !isPreferred(item))
  const longerLength = Math.max(preferred.length, others.length)

  return Array.from({ length: longerLength }, (_, index) => [
    ...preferred.slice(index, index + 1),
    ...others.slice(index, index + 1),
  ]).flat()
}

const FNV_OFFSET_BASIS = 0x811c9dc5
const FNV_PRIME = 0x01000193

export function seededShuffle<Item extends { readonly id: string }>(
  items: readonly Item[],
  seed: string,
): Item[] {
  return items
    .map((item) => ({ item, rank: hashText(`${seed}:${item.id}`) }))
    .toSorted((first, second) => first.rank - second.rank)
    .map(({ item }) => item)
}

function hashText(text: string): number {
  let hash = FNV_OFFSET_BASIS
  for (const character of text) {
    hash = Math.imul(hash ^ (character.codePointAt(0) ?? 0), FNV_PRIME)
  }
  return hash >>> 0
}

export function replaceDishId(
  dishIds: readonly string[],
  replacedId: string,
  newId: string,
): string[] {
  return dishIds.map((id) => (id === replacedId ? newId : id))
}

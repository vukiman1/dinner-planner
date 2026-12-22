export function normalizeIngredientName(name: string): string {
  return name.trim().normalize('NFC').toLocaleLowerCase('vi')
}

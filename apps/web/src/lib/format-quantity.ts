const QUANTITY_FORMAT = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 })

export function formatQuantity(quantity: number | null, unit: string | null): string {
  return [quantity === null ? null : QUANTITY_FORMAT.format(quantity), unit]
    .filter((part) => part !== null)
    .join(' ')
}

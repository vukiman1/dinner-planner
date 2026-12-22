import { expect, it } from 'vitest'
import { formatDateRange } from '@/lib/format-date'

it.each([
  ['names the month once within a month', new Date(2026, 11, 21), new Date(2026, 11, 27), '21 – 27 tháng 12'],
  ['names both months across months', new Date(2026, 11, 28), new Date(2027, 0, 3), '28 tháng 12 – 3 tháng 1'],
])('%s', (_case, from, to, expected) => {
  expect(formatDateRange(from, to)).toBe(expected)
})

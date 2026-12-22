import { expect, it } from 'vitest'
import { getWeekDates, isIsoDate, toIsoDate } from '@/lib/iso-date'

it.each([
  ['Monday', '2026-12-28'],
  ['Sunday', '2027-01-03'],
])('starts the week on Monday when given a %s', (_case, date) => {
  const weekDates = getWeekDates(date)

  expect(weekDates).toHaveLength(7)
  expect([weekDates.at(0), weekDates.at(-1)]).toEqual(['2026-12-28', '2027-01-03'])
})

it('uses the local day late in the evening', () => {
  expect(toIsoDate(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
})

it.each([null, 'hom-nay', '2026-02-30'])('does not accept %s as a date', (text) => {
  expect(isIsoDate(text)).toBe(false)
})

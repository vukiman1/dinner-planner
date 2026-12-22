const LONG_DATE_FORMAT = new Intl.DateTimeFormat('vi-VN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
const DAY_MONTH_FORMAT = new Intl.DateTimeFormat('vi-VN', { day: 'numeric', month: 'long' })
const WEEKDAY_FORMAT = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' })
const SHORT_WEEKDAY_FORMAT = new Intl.DateTimeFormat('vi-VN', { weekday: 'narrow' })

export function formatLongDate(date: Date): string {
  return LONG_DATE_FORMAT.format(date)
}

export function formatWeekday(date: Date): string {
  return WEEKDAY_FORMAT.format(date)
}

export function formatShortWeekday(date: Date): string {
  return SHORT_WEEKDAY_FORMAT.format(date)
}

export function formatDateRange(from: Date, to: Date): string {
  const isSameMonth = from.getMonth() === to.getMonth()
  const start = isSameMonth ? from.getDate() : DAY_MONTH_FORMAT.format(from)
  return `${start} – ${DAY_MONTH_FORMAT.format(to)}`
}

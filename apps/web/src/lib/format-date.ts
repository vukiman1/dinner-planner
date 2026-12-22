const LONG_DATE_FORMAT = new Intl.DateTimeFormat('vi-VN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function formatLongDate(date: Date): string {
  return LONG_DATE_FORMAT.format(date)
}

import { z } from 'zod'

const DATE_PART_LENGTH = 2
const DAYS_PER_WEEK = 7

const isoDateSchema = z.iso.date()

export function isIsoDate(text: string | null | undefined): text is string {
  return isoDateSchema.safeParse(text).success
}

export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(DATE_PART_LENGTH, '0')
  const day = String(date.getDate()).padStart(DATE_PART_LENGTH, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function parseIsoDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00`)
}

export function addDays(isoDate: string, dayCount: number): string {
  const date = parseIsoDate(isoDate)
  date.setDate(date.getDate() + dayCount)
  return toIsoDate(date)
}

export function addWeeks(isoDate: string, weekCount: number): string {
  return addDays(isoDate, weekCount * DAYS_PER_WEEK)
}

export function getWeekDates(isoDate: string): string[] {
  const daysSinceMonday = (parseIsoDate(isoDate).getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK
  const monday = addDays(isoDate, -daysSinceMonday)
  return Array.from({ length: DAYS_PER_WEEK }, (_, index) => addDays(monday, index))
}

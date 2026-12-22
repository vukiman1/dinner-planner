import clsx from 'clsx'
import type { ReactElement } from 'react'
import { formatShortWeekday } from '@/lib/format-date'

interface WeekDayLabelProps {
  readonly date: Date
  readonly isToday: boolean
}

export function WeekDayLabel({ date, isToday }: WeekDayLabelProps): ReactElement {
  return (
    <span
      aria-current={isToday ? 'date' : undefined}
      className={clsx('w-9 shrink-0 text-center leading-tight', isToday && 'text-brand')}
    >
      <span className={clsx('block text-xs font-semibold', !isToday && 'text-ink-soft')}>
        {formatShortWeekday(date)}
      </span>
      <span className="block text-lg leading-tight font-bold">{date.getDate()}</span>
    </span>
  )
}

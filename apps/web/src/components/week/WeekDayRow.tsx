import type { Dish } from '@dinner-planner/shared/dish'
import { PencilSimpleIcon, TrashIcon } from '@phosphor-icons/react'
import clsx from 'clsx'
import type { ReactElement } from 'react'
import { generatePath, Link } from 'react-router-dom'
import { DishPhoto } from '@/components/dish/DishPhoto'
import { IconButton } from '@/components/ui/IconButton'
import { WeekDayLabel } from '@/components/week/WeekDayLabel'
import { ROUTE_PATHS } from '@/config/route-paths'
import { formatWeekday } from '@/lib/format-date'
import { parseIsoDate } from '@/lib/iso-date'
import { joinDishNames } from '@/lib/join-dish-names'

interface WeekDayRowProps {
  readonly date: string
  readonly isToday: boolean
  readonly dishes: readonly Dish[]
  readonly onEdit: () => void
  readonly onClear: () => void
}

export function WeekDayRow({
  date,
  isToday,
  dishes,
  onEdit,
  onClear,
}: WeekDayRowProps): ReactElement {
  const rowClassName = clsx('week-row', isToday && 'border-brand!')
  const weekday = formatWeekday(parseIsoDate(date))
  const label = <WeekDayLabel date={parseIsoDate(date)} isToday={isToday} />

  if (dishes.length === 0) {
    return (
      <button type="button" onClick={onEdit} className={clsx(rowClassName, 'pressable')}>
        {label}
        <span className="text-[0.9375rem] font-semibold text-brand">+ Chọn bữa</span>
      </button>
    )
  }

  return (
    <div className={rowClassName}>
      <Link
        to={generatePath(ROUTE_PATHS.plannedMeal, { date })}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl pressable"
      >
        {label}
        <span className="size-11.5 shrink-0 overflow-hidden rounded-xl">
          <DishPhoto key={dishes[0].id} dish={dishes[0]} />
        </span>
        <span className="line-clamp-2 min-w-0 text-[0.9375rem] leading-tight font-semibold">
          {joinDishNames(dishes)}
        </span>
      </Link>
      <div className="flex shrink-0">
        <IconButton icon={PencilSimpleIcon} label={`Sửa bữa ${weekday}`} onClick={onEdit} />
        <IconButton icon={TrashIcon} label={`Xóa bữa ${weekday}`} onClick={onClear} />
      </div>
    </div>
  )
}

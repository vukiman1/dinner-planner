import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { GlassButton } from '@/components/ui/GlassButton'
import { ICON_SIZES } from '@/config/icon-sizes'
import { formatDateRange } from '@/lib/format-date'
import { addWeeks, parseIsoDate } from '@/lib/iso-date'

interface WeekNavigatorProps {
  readonly weekDates: readonly string[]
  readonly onChange: (date: string) => void
}

export function WeekNavigator({ weekDates, onChange }: WeekNavigatorProps): ReactElement {
  const [firstDate, lastDate] = [weekDates[0], weekDates[weekDates.length - 1]]

  return (
    <div className="mb-3 flex items-center justify-between">
      <GlassButton
        isRound
        accessibleLabel="Tuần trước"
        onClick={() => onChange(addWeeks(firstDate, -1))}
      >
        <CaretLeftIcon aria-hidden weight="bold" size={ICON_SIZES.medium} />
      </GlassButton>
      <p aria-live="polite" className="text-[0.9375rem] font-semibold">
        {formatDateRange(parseIsoDate(firstDate), parseIsoDate(lastDate))}
      </p>
      <GlassButton
        isRound
        accessibleLabel="Tuần sau"
        onClick={() => onChange(addWeeks(firstDate, 1))}
      >
        <CaretRightIcon aria-hidden weight="bold" size={ICON_SIZES.medium} />
      </GlassButton>
    </div>
  )
}

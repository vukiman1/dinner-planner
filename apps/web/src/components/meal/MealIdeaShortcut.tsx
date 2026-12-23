import clsx from 'clsx'
import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { ICON_SIZES } from '@/config/icon-sizes'
import { MEAL_IDEAS } from '@/config/meal-ideas'
import { useRotatingIndex } from '@/hooks/useRotatingIndex'

const IDEA_INTERVAL_MS = 4000

export function MealIdeaShortcut(): ReactElement {
  const { index: shownIndex, pause, resume } = useRotatingIndex(MEAL_IDEAS.length, IDEA_INTERVAL_MS)

  return (
    <div className="pointer-events-none sticky bottom-above-navbar mt-auto -mb-5 flex justify-center pt-6 before:absolute before:-inset-x-5 before:top-0 before:-bottom-above-navbar before:bg-[linear-gradient(#edece900,#edece98c_25%,#ececebf5_44%,#dce3ef)]">
      <Link
        to={MEAL_IDEAS[shownIndex].to}
        onPointerDown={pause}
        onPointerLeave={resume}
        onFocus={pause}
        onBlur={resume}
        className="pressable-button glass-pill pointer-events-auto relative grid h-11.75 items-center overflow-hidden px-4.5 text-[0.9375rem] font-semibold"
      >
        {MEAL_IDEAS.map(({ icon: Icon, label, to }, index) => (
          <span
            key={to}
            aria-hidden={index !== shownIndex}
            className={clsx(
              'col-start-1 row-start-1 flex items-center justify-center gap-2 transition-[opacity,translate] duration-500 ease-smooth motion-reduce:transition-none',
              index !== shownIndex && 'translate-y-3 opacity-0',
            )}
          >
            <Icon aria-hidden size={ICON_SIZES.medium} className="text-brand" />
            {label}
          </span>
        ))}
      </Link>
    </div>
  )
}

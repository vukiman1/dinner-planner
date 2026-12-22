import clsx from 'clsx'
import type { ReactElement, ReactNode } from 'react'

interface ToggleChipProps {
  readonly isSelected: boolean
  readonly onToggle: () => void
  readonly children: ReactNode
}

export function ToggleChip({ isSelected, onToggle, children }: ToggleChipProps): ReactElement {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onToggle}
      className={clsx(
        'min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold',
        isSelected ? 'border-brand bg-brand text-white' : 'border-white/85 bg-glass',
      )}
    >
      {children}
    </button>
  )
}

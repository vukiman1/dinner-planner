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
      className={clsx('chip', isSelected && 'chip-selected')}
    >
      {children}
    </button>
  )
}

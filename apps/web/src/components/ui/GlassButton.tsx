import clsx from 'clsx'
import type { ReactElement, ReactNode } from 'react'

interface GlassButtonProps {
  readonly accessibleLabel?: string
  readonly isRound?: boolean
  readonly onClick: () => void
  readonly children: ReactNode
}

export function GlassButton({
  accessibleLabel,
  isRound = false,
  onClick,
  children,
}: GlassButtonProps): ReactElement {
  return (
    <button
      type="button"
      aria-label={accessibleLabel}
      onClick={onClick}
      className={clsx(
        'pressable-button glass-pill relative flex shrink-0 items-center justify-center after:absolute',
        isRound ? 'size-10 after:-inset-1' : 'h-9 gap-1.5 px-3.5 text-xs font-semibold after:-inset-1.5',
      )}
    >
      {children}
    </button>
  )
}

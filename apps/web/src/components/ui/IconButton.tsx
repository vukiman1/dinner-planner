import type { Icon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

interface IconButtonProps {
  readonly icon: Icon
  readonly label: string
  readonly onClick: () => void
  readonly isDisabled?: boolean
}

export function IconButton({
  icon: Icon,
  label,
  onClick,
  isDisabled = false,
}: IconButtonProps): ReactElement {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={isDisabled}
      className="pressable-button flex size-11 shrink-0 items-center justify-center text-ink-soft disabled:opacity-30"
    >
      <Icon aria-hidden size={ICON_SIZES.medium} />
    </button>
  )
}

import { PlusIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

interface AddRowButtonProps {
  readonly label: string
  readonly onClick: () => void
}

export function AddRowButton({ label, onClick }: AddRowButtonProps): ReactElement {
  return (
    <button
      type="button"
      onClick={onClick}
      className="pressable-button flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand"
    >
      <PlusIcon aria-hidden weight="bold" size={ICON_SIZES.small} />
      {label}
    </button>
  )
}

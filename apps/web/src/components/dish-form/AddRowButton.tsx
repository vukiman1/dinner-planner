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
      className="mt-2 flex min-h-11 items-center gap-1.5 font-semibold text-brand"
    >
      <PlusIcon aria-hidden size={ICON_SIZES.medium} />
      {label}
    </button>
  )
}

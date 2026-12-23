import { XIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

interface ChosenIngredientChipProps {
  readonly name: string
  readonly onRemove: () => void
}

export function ChosenIngredientChip({ name, onRemove }: ChosenIngredientChipProps): ReactElement {
  return (
    <button
      type="button"
      aria-label={`Bỏ ${name}`}
      onClick={onRemove}
      className="pressable-button flex min-h-10 items-center gap-1.5 rounded-full border border-white/80 bg-glass-active pr-2.5 pl-3.5 text-sm font-semibold text-brand motion-safe:animate-pop-in"
    >
      {name}
      <XIcon aria-hidden size={ICON_SIZES.small} />
    </button>
  )
}

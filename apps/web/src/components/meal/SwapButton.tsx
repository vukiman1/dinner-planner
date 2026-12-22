import { ArrowsLeftRightIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { GlassButton } from '@/components/ui/GlassButton'
import { ICON_SIZES } from '@/config/icon-sizes'

interface SwapButtonProps {
  readonly dishName: string
  readonly onClick: () => void
}

export function SwapButton({ dishName, onClick }: SwapButtonProps): ReactElement {
  return (
    <GlassButton accessibleLabel={`Đổi ${dishName}`} onClick={onClick}>
      <ArrowsLeftRightIcon aria-hidden size={ICON_SIZES.small} />
      Đổi
    </GlassButton>
  )
}

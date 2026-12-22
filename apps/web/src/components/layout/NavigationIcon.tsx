import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

interface NavigationIconProps {
  readonly path: string
  readonly className?: string
}

export function NavigationIcon({ path, className }: NavigationIconProps): ReactElement {
  return (
    <svg
      aria-hidden
      width={ICON_SIZES.large}
      height={ICON_SIZES.large}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={path} />
    </svg>
  )
}

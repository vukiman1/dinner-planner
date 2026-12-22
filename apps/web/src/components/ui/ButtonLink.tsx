import type { ReactElement, ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ButtonLinkProps {
  readonly to: string
  readonly isCompact?: boolean
  readonly children: ReactNode
}

export function ButtonLink({ to, isCompact = false, children }: ButtonLinkProps): ReactElement {
  return (
    <Link to={to} className={isCompact ? 'button-primary-compact' : 'button-primary'}>
      {children}
    </Link>
  )
}

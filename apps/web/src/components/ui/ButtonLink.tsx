import type { ReactElement, ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ButtonLinkProps {
  readonly to: string
  readonly children: ReactNode
}

export function ButtonLink({ to, children }: ButtonLinkProps): ReactElement {
  return (
    <Link to={to} className="button-primary">
      {children}
    </Link>
  )
}

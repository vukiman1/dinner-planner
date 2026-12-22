import type { ReactElement, ReactNode } from 'react'

interface SkeletonListProps {
  readonly count: number
  readonly className: string
  readonly children: ReactNode
}

export function SkeletonList({ count, className, children }: SkeletonListProps): ReactElement {
  return (
    <ul aria-hidden className={className}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>{children}</li>
      ))}
    </ul>
  )
}

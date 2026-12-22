import clsx from 'clsx'
import type { ReactElement } from 'react'

interface SkeletonProps {
  readonly className: string
}

export function Skeleton({ className }: SkeletonProps): ReactElement {
  return <span aria-hidden className={clsx('block bg-ink/8 motion-safe:animate-pulse', className)} />
}

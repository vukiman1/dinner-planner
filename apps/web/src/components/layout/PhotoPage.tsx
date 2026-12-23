import type { ReactElement, ReactNode } from 'react'
import { BackButton } from '@/components/layout/BackButton'

interface PhotoPageProps {
  readonly photo: ReactNode
  readonly backFallbackPath: string
  readonly action?: ReactNode
  readonly children: ReactNode
}

export function PhotoPage({
  photo,
  backFallbackPath,
  action,
  children,
}: PhotoPageProps): ReactElement {
  return (
    <main className="flex flex-1 flex-col">
      <div className="sticky top-below-status-bar z-10 flex h-0 items-start justify-between px-5">
        <BackButton fallbackPath={backFallbackPath} />
        {action}
      </div>
      <div className="relative -mt-safe-top h-80 shrink-0">
        {photo}
        <div className="absolute inset-x-0 top-0 h-[calc(var(--spacing-safe-top)*2)] bg-linear-to-b from-white/75 to-transparent" />
      </div>
      <div className="page-background relative -mt-9.5 flex flex-1 flex-col gap-4 rounded-t-4xl px-5 pt-6 pb-safe-bottom">
        {children}
      </div>
    </main>
  )
}

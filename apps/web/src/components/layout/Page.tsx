import type { ReactElement, ReactNode } from 'react'
import { BackButton } from '@/components/layout/BackButton'

interface PageProps {
  readonly title: ReactNode
  readonly eyebrow?: string
  readonly action?: ReactNode
  readonly backFallbackPath?: string
  readonly children: ReactNode
}

export function Page({ title, eyebrow, action, backFallbackPath, children }: PageProps): ReactElement {
  return (
    <main className="page-slide-in flex flex-1 flex-col px-5 pt-6 pb-8">
      <header className="mb-3">
        {eyebrow && <p className="mb-2 text-sm">{eyebrow}</p>}
        <div className="flex min-h-11 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            {backFallbackPath && <BackButton fallbackPath={backFallbackPath} />}
            <h1 className="text-[1.625rem] leading-tight font-bold">{title}</h1>
          </div>
          {action}
        </div>
      </header>
      {children}
    </main>
  )
}

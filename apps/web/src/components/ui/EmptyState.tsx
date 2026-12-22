import type { Icon } from '@phosphor-icons/react'
import type { ReactElement, ReactNode } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

interface EmptyStateProps {
  readonly icon: Icon
  readonly title: string
  readonly description: string
  readonly action?: ReactNode
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps): ReactElement {
  return (
    <section className="flex flex-1 flex-col items-center justify-center text-center">
      <span className="mb-4 flex size-16 items-center justify-center rounded-full bg-brand-soft text-brand">
        <Icon aria-hidden size={ICON_SIZES.large} />
      </span>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 max-w-xs text-ink-soft">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </section>
  )
}

import type { ReactElement, ReactNode } from 'react'

interface ChipRowProps {
  readonly children: ReactNode
}

export function ChipRow({ children }: ChipRowProps): ReactElement {
  return (
    <div className="-mx-5 flex shrink-0 gap-2 overflow-x-auto px-5 scrollbar-none">{children}</div>
  )
}

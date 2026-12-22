import type { ReactElement, ReactNode } from 'react'

interface SectionProps {
  readonly title: string
  readonly children: ReactNode
}

export function Section({ title, children }: SectionProps): ReactElement {
  return (
    <section>
      <h2 className="mb-3 text-lg leading-tight font-bold">{title}</h2>
      {children}
    </section>
  )
}

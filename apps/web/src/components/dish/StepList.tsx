import type { ReactElement } from 'react'

interface StepListProps {
  readonly steps: readonly string[]
}

export function StepList({ steps }: StepListProps): ReactElement {
  return (
    <ol className="glass-card flex flex-col gap-3.5 rounded-3xl p-4.5">
      {steps.map((step, index) => (
        <li key={`${index}-${step}`} className="flex gap-3">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/15 text-sm font-semibold text-brand">
            {index + 1}
          </span>
          <p className="min-w-0 pt-0.5 whitespace-pre-line wrap-break-word">{step}</p>
        </li>
      ))}
    </ol>
  )
}

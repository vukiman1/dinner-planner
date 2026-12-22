import type { ReactElement } from 'react'

interface StepNumberProps {
  readonly value: number
}

export function StepNumber({ value }: StepNumberProps): ReactElement {
  return (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/15 text-sm font-semibold text-brand">
      {value}
    </span>
  )
}

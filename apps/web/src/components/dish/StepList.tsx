import type { ReactElement } from 'react'
import { StepNumber } from '@/components/dish/StepNumber'
import { StepSentence } from '@/components/dish/StepSentence'
import { parseStep } from '@/lib/parse-step'

interface StepListProps {
  readonly steps: readonly string[]
}

export function StepList({ steps }: StepListProps): ReactElement {
  return (
    <ol className="reveal-list flex flex-col gap-3">
      {steps.map((step, index) => (
        <li key={`${index}-${step}`} className="glass-card flex gap-3 rounded-3xl p-4">
          <StepNumber value={index + 1} />
          <div className="flex min-w-0 flex-col gap-2 pt-0.5 leading-relaxed">
            {parseStep(step).map((parts, sentenceIndex) => (
              <StepSentence key={sentenceIndex} parts={parts} />
            ))}
          </div>
        </li>
      ))}
    </ol>
  )
}

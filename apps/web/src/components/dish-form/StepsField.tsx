import { XIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { StepNumber } from '@/components/dish/StepNumber'
import { AddRowButton } from '@/components/dish-form/AddRowButton'
import { createStepDraft } from '@/components/dish-form/dish-draft'
import type { StepDraft } from '@/components/dish-form/dish-draft'
import { IconButton } from '@/components/ui/IconButton'

interface StepsFieldProps {
  readonly steps: readonly StepDraft[]
  readonly onChange: (steps: readonly StepDraft[]) => void
}

export function StepsField({ steps, onChange }: StepsFieldProps): ReactElement {
  function updateContent(key: string, content: string): void {
    onChange(steps.map((step) => (step.key === key ? { ...step, content } : step)))
  }

  return (
    <fieldset className="min-w-0">
      <legend className="field-label">Cách làm</legend>
      <div className="field-card">
        <ol>
          {steps.map(({ key, content }, index) => (
            <li key={key} className="flex items-start gap-3 py-1">
              <span className="py-2">
                <StepNumber value={index + 1} />
              </span>
              <textarea
                aria-label={`Bước ${index + 1}`}
                placeholder="Mô tả bước này"
                rows={1}
                value={content}
                onChange={(event) => updateContent(key, event.target.value)}
                className="row-input field-sizing-content min-w-0 flex-1 resize-none py-2.5"
              />
              <IconButton
                icon={XIcon}
                label={`Xóa bước ${index + 1}`}
                onClick={() => onChange(steps.filter((step) => step.key !== key))}
              />
            </li>
          ))}
        </ol>
        <AddRowButton label="Thêm bước" onClick={() => onChange([...steps, createStepDraft()])} />
      </div>
    </fieldset>
  )
}

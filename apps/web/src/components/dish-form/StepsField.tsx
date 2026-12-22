import { ArrowUpIcon, XIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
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

  function moveUp(index: number): void {
    const reorderedSteps = [...steps]
    const [step] = reorderedSteps.splice(index, 1)
    if (!step) return
    reorderedSteps.splice(index - 1, 0, step)
    onChange(reorderedSteps)
  }

  return (
    <fieldset>
      <legend className="field-label">Các bước</legend>
      <ol className="space-y-2">
        {steps.map(({ key, content }, index) => (
          <li key={key} className="flex items-start">
            <textarea
              aria-label={`Bước ${index + 1}`}
              placeholder={`Bước ${index + 1}`}
              rows={2}
              value={content}
              onChange={(event) => updateContent(key, event.target.value)}
              className="field-input min-w-0 flex-1 py-2.5"
            />
            <IconButton
              icon={ArrowUpIcon}
              label={`Đưa bước ${index + 1} lên trên`}
              onClick={() => moveUp(index)}
              isDisabled={index === 0}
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
    </fieldset>
  )
}

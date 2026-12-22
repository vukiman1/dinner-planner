import clsx from 'clsx'
import { useId } from 'react'
import type { ReactElement } from 'react'

interface ChoiceFieldProps<Value extends string> {
  readonly legend: string
  readonly labels: Readonly<Record<Value, string>>
  readonly options: readonly Value[]
  readonly value: Value
  readonly onChange: (value: Value) => void
}

export function ChoiceField<Value extends string>({
  legend,
  labels,
  options,
  value,
  onChange,
}: ChoiceFieldProps<Value>): ReactElement {
  const name = useId()

  return (
    <fieldset>
      <legend className="field-label">{legend}</legend>
      <div className="flex gap-2">
        {options.map((option) => (
          <label
            key={option}
            className={clsx(
              'flex min-h-11 flex-1 items-center justify-center rounded-xl border has-focus-visible:outline-2 has-focus-visible:outline-brand',
              option === value ? 'border-brand bg-brand-soft font-semibold text-brand' : 'border-line',
            )}
          >
            <input
              type="radio"
              name={name}
              checked={option === value}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            {labels[option]}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

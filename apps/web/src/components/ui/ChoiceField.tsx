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
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className={clsx(
              'chip relative has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand',
              option === value && 'chip-selected',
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

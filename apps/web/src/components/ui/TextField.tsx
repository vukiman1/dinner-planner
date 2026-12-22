import { useId } from 'react'
import type { ReactElement } from 'react'

interface TextFieldProps {
  readonly label: string
  readonly value: string
  readonly onChange: (value: string) => void
  readonly error?: string
  readonly placeholder?: string
  readonly suffix?: string
  readonly inputMode?: 'text' | 'numeric' | 'decimal'
}

export function TextField({
  label,
  value,
  onChange,
  error,
  placeholder,
  suffix,
  inputMode = 'text',
}: TextFieldProps): ReactElement {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          inputMode={inputMode}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="field-input"
        />
        {suffix && (
          <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink-soft">
            {suffix}
          </span>
        )}
      </div>
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

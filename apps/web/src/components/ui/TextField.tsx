import { useId } from 'react'
import type { ReactElement } from 'react'

interface TextFieldProps {
  readonly label: string
  readonly value: string
  readonly onChange: (value: string) => void
  readonly error?: string
  readonly placeholder?: string
  readonly inputMode?: 'text' | 'numeric' | 'decimal'
}

export function TextField({
  label,
  value,
  onChange,
  error,
  placeholder,
  inputMode = 'text',
}: TextFieldProps): ReactElement {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className="flex-1">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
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
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

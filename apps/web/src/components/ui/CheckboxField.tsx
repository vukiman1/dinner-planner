import type { ReactElement } from 'react'

interface CheckboxFieldProps {
  readonly label: string
  readonly isChecked: boolean
  readonly onChange: (isChecked: boolean) => void
}

export function CheckboxField({ label, isChecked, onChange }: CheckboxFieldProps): ReactElement {
  return (
    <label className="flex min-h-11 items-center justify-between gap-4">
      {label}
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(event) => onChange(event.target.checked)}
        className="size-6 accent-brand"
      />
    </label>
  )
}

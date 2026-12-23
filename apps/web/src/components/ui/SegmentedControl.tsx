import clsx from 'clsx'
import type { ReactElement } from 'react'

interface SegmentOption<Value extends string> {
  readonly value: Value
  readonly label: string
}

interface SegmentedControlProps<Value extends string> {
  readonly label: string
  readonly options: readonly SegmentOption<Value>[]
  readonly value: Value
  readonly onChange: (value: Value) => void
}

export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>): ReactElement {
  const selectedIndex = options.findIndex((option) => option.value === value)

  return (
    <div role="group" aria-label={label} className="glass-pill p-1">
      <div className="relative flex">
        <span
          aria-hidden
          style={{
            width: `${100 / options.length}%`,
            transform: `translateX(${selectedIndex * 100}%)`,
          }}
          className="absolute inset-y-0 left-0 rounded-full bg-brand transition-transform duration-300 ease-smooth motion-reduce:transition-none"
        />
        {options.map((option) => {
          const isSelected = option.value === value
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange(option.value)}
              className={clsx(
                'relative h-9 flex-1 rounded-full text-[0.9375rem] transition-[color,scale] duration-300 active:scale-95 motion-reduce:transition-none after:absolute after:-inset-y-1 after:inset-x-0',
                isSelected ? 'font-semibold text-white' : 'font-medium',
              )}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

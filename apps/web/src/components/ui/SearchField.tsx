import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

interface SearchFieldProps {
  readonly label: string
  readonly value: string
  readonly onChange: (value: string) => void
}

export function SearchField({ label, value, onChange }: SearchFieldProps): ReactElement {
  return (
    <div className="relative">
      <MagnifyingGlassIcon
        aria-hidden
        size={ICON_SIZES.medium}
        className="absolute top-1/2 left-4.5 z-1 -translate-y-1/2"
      />
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="glass-card h-13 w-full rounded-3xl pr-4 pl-12 placeholder:text-ink-soft"
      />
    </div>
  )
}

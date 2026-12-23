import type { ReactElement } from 'react'
import { DishRow } from '@/components/dish/DishRow'
import { Section } from '@/components/ui/Section'
import type { DishMatch } from '@/lib/match-dishes-by-ingredients'

interface DishMatchListProps {
  readonly title: string
  readonly matches: readonly DishMatch[]
}

export function DishMatchList({ title, matches }: DishMatchListProps): ReactElement | null {
  if (matches.length === 0) return null

  return (
    <Section title={title}>
      <ul className="reveal-list flex flex-col gap-3">
        {matches.map(({ dish, missingNames }) => (
          <li key={dish.id}>
            <DishRow dish={dish} detail={formatMissingNames(missingNames)} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

function formatMissingNames(names: readonly string[]): string | undefined {
  if (names.length === 0) return undefined
  return `Thiếu ${names.length}: ${names.join(', ').toLocaleLowerCase('vi')}`
}

import { useState } from 'react'
import type { FormEvent, ReactElement } from 'react'
import { ChosenIngredientChip } from '@/components/ingredient/ChosenIngredientChip'
import { SearchField } from '@/components/ui/SearchField'
import { ToggleChip } from '@/components/ui/ToggleChip'
import { findIngredientName } from '@/lib/find-ingredient-name'
import { removeDiacritics } from '@/lib/remove-diacritics'

interface IngredientPickerProps {
  readonly knownNames: readonly string[]
  readonly chosenNames: readonly string[]
  readonly onToggle: (name: string) => void
}

export function IngredientPicker({
  knownNames,
  chosenNames,
  onToggle,
}: IngredientPickerProps): ReactElement {
  const [searchText, setSearchText] = useState('')
  const typedName = searchText.trim()
  const plainSearchText = removeDiacritics(typedName)

  const isSuggesting = typedName !== '' || chosenNames.length === 0
  const suggestedNames = knownNames.filter(
    (name) => !chosenNames.includes(name) && removeDiacritics(name).includes(plainSearchText),
  )
  const matchingName = findIngredientName([...knownNames, ...chosenNames], typedName)
  const isNewName = typedName !== '' && !matchingName

  function addIngredient(name: string): void {
    if (!chosenNames.includes(name)) onToggle(name)
    setSearchText('')
  }

  function addTypedIngredient(event: FormEvent): void {
    event.preventDefault()
    if (typedName !== '') addIngredient(matchingName ?? typedName)
  }

  return (
    <div className="flex flex-col gap-3">
      <form onSubmit={addTypedIngredient}>
        <SearchField label="Thêm nguyên liệu" value={searchText} onChange={setSearchText} />
      </form>
      {chosenNames.length > 0 && (
        <ul aria-label="Nguyên liệu đang có" className="flex flex-wrap gap-2">
          {chosenNames.map((name) => (
            <li key={name}>
              <ChosenIngredientChip name={name} onRemove={() => onToggle(name)} />
            </li>
          ))}
        </ul>
      )}
      {isSuggesting && (
        <div role="group" aria-label="Gợi ý nguyên liệu" className="flex flex-wrap gap-2">
          {suggestedNames.map((name) => (
            <ToggleChip key={name} isSelected={false} onToggle={() => addIngredient(name)}>
              {name}
            </ToggleChip>
          ))}
          {isNewName && (
            <ToggleChip isSelected={false} onToggle={() => addIngredient(typedName)}>
              Thêm "{typedName}"
            </ToggleChip>
          )}
        </div>
      )}
    </div>
  )
}

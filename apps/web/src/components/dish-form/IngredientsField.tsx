import { XIcon } from '@phosphor-icons/react'
import { useId } from 'react'
import type { ReactElement } from 'react'
import { AddRowButton } from '@/components/dish-form/AddRowButton'
import { createIngredientDraft } from '@/components/dish-form/dish-draft'
import type { IngredientDraft } from '@/components/dish-form/dish-draft'
import { IconButton } from '@/components/ui/IconButton'

interface IngredientsFieldProps {
  readonly ingredients: readonly IngredientDraft[]
  readonly suggestedNames: readonly string[]
  readonly error?: string
  readonly onChange: (ingredients: readonly IngredientDraft[]) => void
}

export function IngredientsField({
  ingredients,
  suggestedNames,
  error,
  onChange,
}: IngredientsFieldProps): ReactElement {
  const suggestionsId = useId()

  function updateIngredient(key: string, changes: Partial<IngredientDraft>): void {
    onChange(
      ingredients.map((ingredient) =>
        ingredient.key === key ? { ...ingredient, ...changes } : ingredient,
      ),
    )
  }

  return (
    <fieldset className="min-w-0">
      <legend className="field-label">Nguyên liệu</legend>
      <datalist id={suggestionsId}>
        {suggestedNames.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      <div className="field-card">
        <ul>
          {ingredients.map(({ key, name, quantity, unit }) => (
            <li key={key} className="flex items-center gap-1">
              <input
                aria-label="Tên nguyên liệu"
                placeholder="Thịt gà"
                list={suggestionsId}
                value={name}
                onChange={(event) => updateIngredient(key, { name: event.target.value })}
                className="row-input min-w-0 flex-1"
              />
              <input
                aria-label="Số lượng"
                placeholder="400"
                inputMode="decimal"
                value={quantity}
                onChange={(event) => updateIngredient(key, { quantity: event.target.value })}
                className="row-input w-12 shrink-0 text-right"
              />
              <input
                aria-label="Đơn vị"
                placeholder="g"
                value={unit}
                onChange={(event) => updateIngredient(key, { unit: event.target.value })}
                className="row-input w-14 shrink-0"
              />
              <IconButton
                icon={XIcon}
                label="Xóa nguyên liệu"
                onClick={() => onChange(ingredients.filter((ingredient) => ingredient.key !== key))}
              />
            </li>
          ))}
        </ul>
        <AddRowButton
          label="Thêm nguyên liệu"
          onClick={() => onChange([...ingredients, createIngredientDraft()])}
        />
      </div>
      {error && <p className="field-error">{error}</p>}
    </fieldset>
  )
}

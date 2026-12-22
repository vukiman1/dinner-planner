import { DishKind, DishStatus } from '@dinner-planner/shared/dish'
import type { NewDish } from '@dinner-planner/shared/dish'
import { useState } from 'react'
import type { FormEvent, ReactElement } from 'react'
import { createDishDraft } from '@/components/dish-form/dish-draft'
import type { DishDraft } from '@/components/dish-form/dish-draft'
import { IngredientsField } from '@/components/dish-form/IngredientsField'
import { parseDishDraft } from '@/components/dish-form/parse-dish-draft'
import type { DishDraftErrors } from '@/components/dish-form/parse-dish-draft'
import { PhotoField } from '@/components/dish-form/PhotoField'
import { StepsField } from '@/components/dish-form/StepsField'
import { SubmitBar } from '@/components/dish-form/SubmitBar'
import { TagsField } from '@/components/dish-form/TagsField'
import { CheckboxField } from '@/components/ui/CheckboxField'
import { ChoiceField } from '@/components/ui/ChoiceField'
import { TextField } from '@/components/ui/TextField'
import { DISH_KIND_LABELS, DISH_STATUS_LABELS, GOOD_NEXT_DAY_LABEL } from '@/config/dish-labels'

interface DishFormProps {
  readonly suggestedIngredientNames: readonly string[]
  readonly onSubmit: (newDish: NewDish, photo: Blob | null) => Promise<void>
}

export function DishForm({ suggestedIngredientNames, onSubmit }: DishFormProps): ReactElement {
  const [draft, setDraft] = useState<DishDraft>(createDishDraft)
  const [photo, setPhoto] = useState<Blob | null>(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const result = parseDishDraft(draft)
  const errors: DishDraftErrors = hasSubmitted && !result.isValid ? result.errors : {}

  function updateDraft(changes: Partial<DishDraft>): void {
    setDraft((current) => ({ ...current, ...changes }))
  }

  async function submit(event: FormEvent): Promise<void> {
    event.preventDefault()
    setHasSubmitted(true)
    if (!result.isValid) return

    setIsSaving(true)
    await onSubmit(result.newDish, photo).finally(() => setIsSaving(false))
  }

  return (
    <form noValidate onSubmit={(event) => void submit(event)} className="space-y-6">
      <PhotoField onChange={setPhoto} />
      <TextField
        label="Tên món"
        placeholder="Cá kho tộ"
        value={draft.name}
        onChange={(name) => updateDraft({ name })}
        error={errors.name}
      />
      <ChoiceField
        legend="Loại món"
        options={Object.values(DishKind)}
        labels={DISH_KIND_LABELS}
        value={draft.kind}
        onChange={(kind) => updateDraft({ kind })}
      />
      <div className="flex gap-3">
        <TextField
          label="Thời gian nấu (phút)"
          inputMode="numeric"
          value={draft.cookingMinutes}
          onChange={(cookingMinutes) => updateDraft({ cookingMinutes })}
          error={errors.cookingMinutes}
        />
        <TextField
          label="Số phần"
          inputMode="numeric"
          value={draft.servings}
          onChange={(servings) => updateDraft({ servings })}
          error={errors.servings}
        />
      </div>
      <IngredientsField
        ingredients={draft.ingredients}
        suggestedNames={suggestedIngredientNames}
        error={errors.ingredients}
        onChange={(ingredients) => updateDraft({ ingredients })}
      />
      <StepsField steps={draft.steps} onChange={(steps) => updateDraft({ steps })} />
      <TagsField tags={draft.tags} onChange={(tags) => updateDraft({ tags })} />
      <CheckboxField
        label={GOOD_NEXT_DAY_LABEL}
        isChecked={draft.isGoodNextDay}
        onChange={(isGoodNextDay) => updateDraft({ isGoodNextDay })}
      />
      <ChoiceField
        legend="Trạng thái"
        options={Object.values(DishStatus)}
        labels={DISH_STATUS_LABELS}
        value={draft.status}
        onChange={(status) => updateDraft({ status })}
      />
      <TextField
        label="Calo mỗi phần (không bắt buộc)"
        inputMode="decimal"
        placeholder="420"
        value={draft.calories}
        onChange={(calories) => updateDraft({ calories })}
        error={errors.nutritionPerServing}
      />
      <SubmitBar isSaving={isSaving} hasErrors={Object.keys(errors).length > 0} />
    </form>
  )
}

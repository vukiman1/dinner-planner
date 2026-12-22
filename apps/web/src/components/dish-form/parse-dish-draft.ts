import { newDishSchema } from '@dinner-planner/shared/dish'
import type { NewDish } from '@dinner-planner/shared/dish'
import type { DishDraft, IngredientDraft } from '@/components/dish-form/dish-draft'

const FIELD_ERROR_MESSAGES = {
  name: 'Nhập tên món',
  cookingMinutes: 'Nhập số phút, từ 1 trở lên',
  servings: 'Nhập số phần, từ 1 trở lên',
  ingredients: 'Mỗi nguyên liệu cần có tên, số lượng phải là số lớn hơn 0',
  nutritionPerServing: 'Calo phải là số',
} as const

type DishDraftField = keyof typeof FIELD_ERROR_MESSAGES
export type DishDraftErrors = Partial<Record<DishDraftField, string>>

type DishDraftResult =
  | { readonly isValid: true; readonly newDish: NewDish }
  | { readonly isValid: false; readonly errors: DishDraftErrors }

export function parseDishDraft(draft: DishDraft): DishDraftResult {
  const calories = parseOptionalNumber(draft.calories)
  const result = newDishSchema.safeParse({
    name: draft.name,
    kind: draft.kind,
    status: draft.status,
    tags: draft.tags,
    cookingMinutes: parseOptionalNumber(draft.cookingMinutes),
    servings: parseOptionalNumber(draft.servings),
    isGoodNextDay: draft.isGoodNextDay,
    ingredients: draft.ingredients.filter(hasIngredientContent).map(({ name, quantity, unit }) => ({
      name,
      quantity: parseOptionalNumber(quantity),
      unit: unit.trim() || null,
    })),
    steps: draft.steps.map(({ content }) => content.trim()).filter(Boolean),
    nutritionPerServing:
      calories === null
        ? null
        : { calories, proteinGrams: null, fiberGrams: null, isOutdated: false },
  })
  if (result.success) return { isValid: true, newDish: result.data }

  const invalidFields = result.error.issues.map(({ path }) => path[0]).filter(isDishDraftField)
  if (invalidFields.length === 0) throw result.error
  return {
    isValid: false,
    errors: Object.fromEntries(invalidFields.map((field) => [field, FIELD_ERROR_MESSAGES[field]])),
  }
}

function hasIngredientContent({ name, quantity, unit }: IngredientDraft): boolean {
  return [name, quantity, unit].some((value) => value.trim() !== '')
}

function parseOptionalNumber(text: string): number | null {
  const normalizedText = text.trim().replace(',', '.')
  return normalizedText === '' ? null : Number(normalizedText)
}

function isDishDraftField(field: PropertyKey | undefined): field is DishDraftField {
  return field !== undefined && field in FIELD_ERROR_MESSAGES
}

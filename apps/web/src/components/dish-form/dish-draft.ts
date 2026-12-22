import { DishKind } from '@dinner-planner/shared/dish'

export interface IngredientDraft {
  readonly key: string
  readonly name: string
  readonly quantity: string
  readonly unit: string
}

export interface StepDraft {
  readonly key: string
  readonly content: string
}

export interface DishDraft {
  readonly name: string
  readonly kind: DishKind
  readonly cookingMinutes: string
  readonly ingredients: readonly IngredientDraft[]
  readonly steps: readonly StepDraft[]
  readonly calories: string
}

const DEFAULT_COOKING_MINUTES = '30'

export function createIngredientDraft(): IngredientDraft {
  return { key: crypto.randomUUID(), name: '', quantity: '', unit: '' }
}

export function createStepDraft(): StepDraft {
  return { key: crypto.randomUUID(), content: '' }
}

export function createDishDraft(): DishDraft {
  return {
    name: '',
    kind: DishKind.Main,
    cookingMinutes: DEFAULT_COOKING_MINUTES,
    ingredients: [createIngredientDraft()],
    steps: [createStepDraft()],
    calories: '',
  }
}

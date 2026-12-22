import { expect, it } from 'vitest'
import { createDishDraft } from '@/components/dish-form/dish-draft'
import type { DishDraft } from '@/components/dish-form/dish-draft'
import { parseDishDraft } from '@/components/dish-form/parse-dish-draft'

function createNamedDraft(changes: Partial<DishDraft> = {}): DishDraft {
  return { ...createDishDraft(), name: 'Cá kho tộ', ...changes }
}

it('accepts a dish with only a name and leaves the blank rows out', () => {
  expect(parseDishDraft(createNamedDraft())).toMatchObject({
    isValid: true,
    newDish: { name: 'Cá kho tộ', ingredients: [], steps: [], nutritionPerServing: null },
  })
})

it('reads a decimal comma in an ingredient quantity', () => {
  const draft = createNamedDraft({
    ingredients: [{ key: 'a', name: 'Đường', quantity: '0,5', unit: '' }],
  })

  expect(parseDishDraft(draft)).toMatchObject({
    newDish: { ingredients: [{ name: 'Đường', quantity: 0.5, unit: null }] },
  })
})

it.each<[string, Partial<DishDraft>, string]>([
  ['a blank name', { name: ' ' }, 'name'],
  ['no cooking time', { cookingMinutes: '' }, 'cookingMinutes'],
  ['zero servings', { servings: '0' }, 'servings'],
  [
    'an ingredient without a name',
    { ingredients: [{ key: 'a', name: '', quantity: '2', unit: 'củ' }] },
    'ingredients',
  ],
  ['calories that are not a number', { calories: 'nhiều' }, 'nutritionPerServing'],
])('points at the field with %s', (_case, changes, field) => {
  const result = parseDishDraft(createNamedDraft(changes))

  expect(result.isValid || Object.keys(result.errors)).toEqual([field])
})

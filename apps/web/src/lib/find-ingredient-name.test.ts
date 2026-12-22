import { expect, it } from 'vitest'
import { findIngredientName } from '@/lib/find-ingredient-name'

const KNOWN_NAMES = ['Bò', 'Bơ', 'Trứng']

it.each<[string, string, string | undefined]>([
  ['the name with the same diacritics first', ' bơ ', 'Bơ'],
  ['a name typed without diacritics', 'trung', 'Trứng'],
  ['nothing for an unknown name', 'nấm', undefined],
])('finds %s', (_case, text, expected) => {
  expect(findIngredientName(KNOWN_NAMES, text)).toBe(expected)
})

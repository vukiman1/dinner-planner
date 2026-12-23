import { expect, it } from 'vitest'
import { isPantryStaple, isSeasoning } from '@/lib/pantry'

it.each(['Nước mắm', 'muối', 'Dầu ăn', 'Bột canh', 'Dầu hào', 'Tiêu'])(
  'treats %s as a seasoning kept at home',
  (name) => {
    expect(isSeasoning(name)).toBe(true)
  },
)

it('treats fresh garlic as a staple that may still need buying', () => {
  expect(isPantryStaple('Tỏi')).toBe(true)
  expect(isSeasoning('Tỏi')).toBe(false)
})

it('treats meat as neither a staple nor a seasoning', () => {
  expect(isPantryStaple('Thịt băm')).toBe(false)
  expect(isSeasoning('Thịt băm')).toBe(false)
})

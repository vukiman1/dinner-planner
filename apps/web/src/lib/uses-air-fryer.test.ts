import { expect, it } from 'vitest'
import { usesAirFryer } from '@/lib/uses-air-fryer'
import { createDish } from '@/test-support/create-dish'

it.each([
  ['its name', createDish({ name: 'Thịt nướng nồi chiên không dầu' })],
  ['a step', createDish({ steps: ['Sơ chế thịt.', 'Nồi chiên làm nóng 3 phút.'] })],
])('finds the air fryer in %s', (_place, dish) => {
  expect(usesAirFryer(dish)).toBe(true)
})

it('does not count a dish fried in a pan', () => {
  expect(usesAirFryer(createDish({ name: 'Trứng chiên', steps: ['Chiên trên chảo.'] }))).toBe(false)
})

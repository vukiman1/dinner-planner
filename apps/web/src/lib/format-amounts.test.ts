import { expect, it } from 'vitest'
import { formatAmounts } from '@/lib/format-amounts'

it('joins amounts in different units', () => {
  expect(
    formatAmounts([
      { quantity: 1.5, unit: 'thìa canh' },
      { quantity: 1, unit: 'thìa cà phê' },
    ]),
  ).toBe('1,5 thìa canh + 1 thìa cà phê')
})

it('leaves out an amount nobody wrote down', () => {
  expect(
    formatAmounts([
      { quantity: null, unit: null },
      { quantity: 2, unit: 'tép' },
    ]),
  ).toBe('2 tép')
})

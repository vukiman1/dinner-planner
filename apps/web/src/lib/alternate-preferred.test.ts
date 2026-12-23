import { expect, it } from 'vitest'
import { alternatePreferred } from '@/lib/alternate-preferred'

const isEven = (value: number): boolean => value % 2 === 0

it('starts with a preferred item and takes turns', () => {
  expect(alternatePreferred([1, 3, 2, 5, 4], isEven)).toEqual([2, 1, 4, 3, 5])
})

it('keeps every item when there are more preferred ones', () => {
  expect(alternatePreferred([2, 4, 1, 6], isEven)).toEqual([2, 1, 4, 6])
})

it('keeps the order when nothing is preferred', () => {
  expect(alternatePreferred([5, 1, 3], isEven)).toEqual([5, 1, 3])
})

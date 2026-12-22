import { expect, it } from 'vitest'
import { findActiveTabIndex, NO_ACTIVE_TAB } from '@/lib/find-active-tab-index'

it('keeps the home tab active while viewing a meal', () => {
  expect(findActiveTabIndex('/meal')).toBe(findActiveTabIndex('/'))
})

it('has no active tab on a dish page', () => {
  expect(findActiveTabIndex('/library/dish-1')).toBe(NO_ACTIVE_TAB)
})

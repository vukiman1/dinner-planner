import { expect, it } from 'vitest'
import { findActiveTabIndex, NO_ACTIVE_TAB } from '@/lib/find-active-tab-index'

it('keeps the home tab active while viewing a meal', () => {
  expect(findActiveTabIndex('/meal')).toBe(findActiveTabIndex('/'))
})

it('keeps the week tab active while viewing a planned meal', () => {
  expect(findActiveTabIndex('/week/2026-12-23')).toBe(findActiveTabIndex('/week'))
})

it('has no active tab on a dish page', () => {
  expect(findActiveTabIndex('/library/dish-1')).toBe(NO_ACTIVE_TAB)
})

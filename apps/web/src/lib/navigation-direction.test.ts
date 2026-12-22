import { expect, it } from 'vitest'
import {
  getEntryDirection,
  getNavigationDirection,
  NavigationDirection,
} from '@/lib/navigation-direction'

it('moves forward to a tab on the right', () => {
  expect(getNavigationDirection('/', '/week')).toBe(NavigationDirection.Forward)
})

it('moves back to a tab on the left', () => {
  expect(getNavigationDirection('/library', '/ingredients')).toBe(NavigationDirection.Back)
})

it('moves forward when a tab opens a detail page', () => {
  expect(getNavigationDirection('/library', '/library/dish-1')).toBe(NavigationDirection.Forward)
})

it('moves back when a detail page returns to a tab', () => {
  expect(getNavigationDirection('/library/new', '/library')).toBe(NavigationDirection.Back)
})

it('moves forward from a meal to one of its dishes', () => {
  expect(getNavigationDirection('/meal', '/library/dish-1')).toBe(NavigationDirection.Forward)
})

it('moves back from a dish to its meal', () => {
  expect(getNavigationDirection('/library/dish-1', '/meal')).toBe(NavigationDirection.Back)
})

it('moves back from a dish to its planned meal', () => {
  expect(getNavigationDirection('/library/dish-1', '/week/2026-12-23')).toBe(
    NavigationDirection.Back,
  )
})

it('slides the skeleton of the next page in', () => {
  const direction = getEntryDirection(
    { pathname: '/', isSkeleton: false },
    { pathname: '/meal', isSkeleton: true },
  )
  expect(direction).toBe(NavigationDirection.Forward)
})

it('does not slide again when the content replaces its skeleton', () => {
  const direction = getEntryDirection(
    { pathname: '/meal', isSkeleton: true },
    { pathname: '/meal', isSkeleton: false },
  )
  expect(direction).toBeUndefined()
})

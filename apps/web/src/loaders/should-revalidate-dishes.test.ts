import { expect, it } from 'vitest'
import { shouldRevalidateDishes } from '@/loaders/should-revalidate-dishes'

const ROUTE_ARGS = { currentParams: {}, nextParams: {}, defaultShouldRevalidate: true }
const MEAL_URL = new URL('http://localhost/meal?dish=chicken')

it('keeps the loaded dishes when only the search params change', () => {
  const nextUrl = new URL('http://localhost/meal?dish=tofu')
  expect(shouldRevalidateDishes({ ...ROUTE_ARGS, currentUrl: MEAL_URL, nextUrl })).toBe(false)
})

it('loads the dishes again when the same page is reopened', () => {
  expect(shouldRevalidateDishes({ ...ROUTE_ARGS, currentUrl: MEAL_URL, nextUrl: MEAL_URL })).toBe(
    true,
  )
})

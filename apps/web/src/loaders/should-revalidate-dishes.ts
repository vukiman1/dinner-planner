import type { ShouldRevalidateFunctionArgs } from 'react-router-dom'

export function shouldRevalidateDishes({
  currentUrl,
  nextUrl,
  defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs): boolean {
  return currentUrl.search === nextUrl.search && defaultShouldRevalidate
}

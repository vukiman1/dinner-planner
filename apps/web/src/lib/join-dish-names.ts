import type { Dish } from '@dinner-planner/shared/dish'

export function joinDishNames(dishes: readonly Dish[]): string {
  return dishes
    .map(({ name }, index) => (index === 0 ? name : lowerFirstLetter(name)))
    .join(', ')
}

function lowerFirstLetter(text: string): string {
  return text.charAt(0).toLocaleLowerCase('vi') + text.slice(1)
}

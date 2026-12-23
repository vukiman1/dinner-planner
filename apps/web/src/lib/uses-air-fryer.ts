import type { Dish } from '@dinner-planner/shared/dish'

const AIR_FRYER_NAME = 'nồi chiên'

export function usesAirFryer({ name, steps }: Dish): boolean {
  return [name, ...steps].some((text) =>
    text.normalize('NFC').toLocaleLowerCase('vi').includes(AIR_FRYER_NAME),
  )
}

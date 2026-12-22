import { DishKind } from '@dinner-planner/shared/dish'
import type { Dish } from '@dinner-planner/shared/dish'
import { expect, it } from 'vitest'
import { EMPTY_DISH_FILTER, filterDishes } from '@/lib/filter-dishes'
import type { DishFilter } from '@/lib/filter-dishes'
import { createDish } from '@/test-support/create-dish'

const TOFU = createDish({ name: 'Đậu hũ sốt cà' })
const SPINACH = createDish({ name: 'Rau muống xào', kind: DishKind.Vegetable })

it.each<[string, Partial<DishFilter>, readonly Dish[]]>([
  ['no filter', {}, [TOFU, SPINACH]],
  ['a name typed without diacritics', { searchText: ' dau hu ' }, [TOFU]],
  ['a name typed with diacritics', { searchText: 'muống' }, [SPINACH]],
  ['a kind', { kind: DishKind.Vegetable }, [SPINACH]],
  ['a name and a kind that do not go together', { searchText: 'rau', kind: DishKind.Main }, []],
])('matches dishes by %s', (_case, changes, expected) => {
  expect(filterDishes([TOFU, SPINACH], { ...EMPTY_DISH_FILTER, ...changes })).toEqual(expected)
})

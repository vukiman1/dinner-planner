import { DishKind, DishStatus, DishTag } from '@dinner-planner/shared/dish'
import type { Dish } from '@dinner-planner/shared/dish'
import { expect, it } from 'vitest'
import { EMPTY_DISH_FILTER, filterDishes } from '@/lib/filter-dishes'
import type { DishFilter } from '@/lib/filter-dishes'
import { createDish } from '@/test-support/create-dish'

const TOFU = createDish({ name: 'Đậu hũ sốt cà', tags: [DishTag.Vegetarian, DishTag.Quick] })
const SPINACH = createDish({ name: 'Rau muống xào', kind: DishKind.Vegetable, isFavorite: true })
const BRAISED_FISH = createDish({
  name: 'Cá kho tộ',
  status: DishStatus.WantToTry,
  tags: [DishTag.Quick],
})

it.each<[string, Partial<DishFilter>, readonly Dish[]]>([
  ['no filter', {}, [TOFU, SPINACH, BRAISED_FISH]],
  ['a name typed without diacritics', { searchText: ' dau hu ' }, [TOFU]],
  ['a name typed with diacritics', { searchText: 'muống' }, [SPINACH]],
  ['a kind', { kind: DishKind.Vegetable }, [SPINACH]],
  ['favorites', { isFavoriteOnly: true }, [SPINACH]],
  ['dishes to try', { isWantToTryOnly: true }, [BRAISED_FISH]],
  ['several tags at once', { tags: [DishTag.Vegetarian, DishTag.Quick] }, [TOFU]],
])('matches dishes by %s', (_case, changes, expected) => {
  const result = filterDishes([TOFU, SPINACH, BRAISED_FISH], { ...EMPTY_DISH_FILTER, ...changes })

  expect(result).toEqual(expected)
})

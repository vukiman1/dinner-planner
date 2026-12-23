import type { ReactElement } from 'react'
import { useLoaderData } from 'react-router-dom'
import type { getRecentDishes } from '@/api/dish.api'
import { DishMatchList } from '@/components/ingredient/DishMatchList'
import { IngredientPicker } from '@/components/ingredient/IngredientPicker'
import { NoDishMatch } from '@/components/ingredient/NoDishMatch'
import { Page } from '@/components/layout/Page'
import { PAGE_TITLES } from '@/config/page-titles'
import { useChosenIngredients } from '@/hooks/useChosenIngredients'
import { collectIngredientNames } from '@/lib/collect-ingredient-names'
import { matchDishesByIngredients } from '@/lib/match-dishes-by-ingredients'
import { isPantryStaple } from '@/lib/pantry'

export function IngredientsPage(): ReactElement {
  const dishes = useLoaderData<typeof getRecentDishes>()
  const { chosenNames, toggleIngredient } = useChosenIngredients()

  const knownNames = collectIngredientNames(dishes).filter((name) => !isPantryStaple(name))
  const matches = matchDishesByIngredients(dishes, chosenNames)
  const hasChosen = chosenNames.length > 0

  return (
    <Page title={PAGE_TITLES.ingredients}>
      <div className="flex flex-col gap-3">
        <IngredientPicker
          knownNames={knownNames}
          chosenNames={chosenNames}
          onToggle={toggleIngredient}
        />
        {!hasChosen && (
          <p className="text-sm text-ink-soft">
            Gia vị cơ bản như nước mắm, hành, tỏi được coi là nhà luôn có.
          </p>
        )}
        <DishMatchList
          title="Đủ nguyên liệu"
          matches={matches.filter(({ missingNames }) => missingNames.length === 0)}
        />
        <DishMatchList
          title="Còn thiếu"
          matches={matches.filter(({ missingNames }) => missingNames.length > 0)}
        />
        {hasChosen && matches.length === 0 && <NoDishMatch />}
      </div>
    </Page>
  )
}

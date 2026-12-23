import type { DishIngredient } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { IngredientList } from '@/components/dish/IngredientList'
import { Section } from '@/components/ui/Section'
import { INGREDIENT_SECTION_TITLES } from '@/config/ingredient-section-titles'
import { isSeasoning } from '@/lib/pantry'

interface IngredientSectionsProps {
  readonly ingredients: readonly DishIngredient[]
}

export function IngredientSections({ ingredients }: IngredientSectionsProps): ReactElement {
  const toBuy = ingredients.filter(({ name }) => !isSeasoning(name))
  const atHome = ingredients.filter(({ name }) => isSeasoning(name))

  return (
    <div className="flex flex-col gap-3">
      {toBuy.length > 0 && (
        <Section title={INGREDIENT_SECTION_TITLES.toBuy}>
          <IngredientList ingredients={toBuy} />
        </Section>
      )}
      {atHome.length > 0 && (
        <Section title={INGREDIENT_SECTION_TITLES.atHome}>
          <IngredientList ingredients={atHome} />
        </Section>
      )}
    </div>
  )
}

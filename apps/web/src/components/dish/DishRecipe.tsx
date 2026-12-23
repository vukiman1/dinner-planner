import type { Dish } from '@dinner-planner/shared/dish'
import { useState } from 'react'
import type { ReactElement } from 'react'
import { IngredientSections } from '@/components/dish/IngredientSections'
import { StepList } from '@/components/dish/StepList'
import { SegmentedControl } from '@/components/ui/SegmentedControl'

enum RecipeTab {
  Ingredients = 'ingredients',
  Steps = 'steps',
}

const RECIPE_TAB_OPTIONS = [
  { value: RecipeTab.Ingredients, label: 'Nguyên liệu' },
  { value: RecipeTab.Steps, label: 'Cách làm' },
] as const

interface DishRecipeProps {
  readonly dish: Dish
}

export function DishRecipe({ dish }: DishRecipeProps): ReactElement {
  const [tab, setTab] = useState<RecipeTab>(RecipeTab.Ingredients)

  return (
    <>
      <SegmentedControl
        label="Công thức"
        options={RECIPE_TAB_OPTIONS}
        value={tab}
        onChange={setTab}
      />
      <div key={tab} className="motion-safe:animate-fade-in">
        {tab === RecipeTab.Ingredients ? renderIngredients(dish) : renderSteps(dish)}
      </div>
    </>
  )
}

function renderIngredients({ ingredients }: Dish): ReactElement {
  if (ingredients.length === 0) {
    return <p className="text-ink-soft">Món này chưa ghi nguyên liệu.</p>
  }
  return <IngredientSections ingredients={ingredients} />
}

function renderSteps({ steps }: Dish): ReactElement {
  if (steps.length === 0) return <p className="text-ink-soft">Món này chưa ghi cách làm.</p>
  return <StepList steps={steps} />
}

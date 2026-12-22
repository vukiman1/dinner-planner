import { useSearchParams } from 'react-router-dom'
import { toggleItem } from '@/lib/toggle-item'

const INGREDIENT_PARAM = 'have'

interface ChosenIngredients {
  readonly chosenNames: readonly string[]
  readonly toggleIngredient: (name: string) => void
}

export function useChosenIngredients(): ChosenIngredients {
  const [searchParams, setSearchParams] = useSearchParams()
  const chosenNames = searchParams.getAll(INGREDIENT_PARAM)

  function toggleIngredient(name: string): void {
    setSearchParams(
      { [INGREDIENT_PARAM]: toggleItem(chosenNames, name) },
      { replace: true, preventScrollReset: true },
    )
  }

  return { chosenNames, toggleIngredient }
}

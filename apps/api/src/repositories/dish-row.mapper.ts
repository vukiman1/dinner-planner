import type { Dish, NutritionPerServing } from '@dinner-planner/shared/dish'
import type { dishes, dishIngredients, dishSteps, ingredients } from '../database/schema'

export interface StoredDish extends Omit<Dish, 'photoUrl' | 'thumbnailUrl'> {
  readonly photoFileName: string | null
}

type DishIngredientRow = typeof dishIngredients.$inferSelect & {
  readonly ingredient: typeof ingredients.$inferSelect
}

type DishRow = typeof dishes.$inferSelect & {
  readonly ingredients: readonly DishIngredientRow[]
  readonly steps: readonly (typeof dishSteps.$inferSelect)[]
}

export function toDishColumns(dish: StoredDish): Omit<typeof dishes.$inferInsert, 'createdAt'> {
  return {
    id: dish.id,
    name: dish.name,
    kind: dish.kind,
    photoFileName: dish.photoFileName,
    cookingMinutes: dish.cookingMinutes,
    calories: dish.nutritionPerServing?.calories ?? null,
    proteinGrams: dish.nutritionPerServing?.proteinGrams ?? null,
    fiberGrams: dish.nutritionPerServing?.fiberGrams ?? null,
    isNutritionOutdated: dish.nutritionPerServing?.isOutdated ?? false,
  }
}

export function toStoredDish(row: DishRow): StoredDish {
  return {
    id: row.id,
    name: row.name,
    kind: row.kind,
    photoFileName: row.photoFileName,
    cookingMinutes: row.cookingMinutes,
    ingredients: row.ingredients.map(({ ingredient, quantity, unit }) => ({
      name: ingredient.name,
      quantity,
      unit,
    })),
    steps: row.steps.map(({ content }) => content),
    nutritionPerServing: toNutrition(row),
  }
}

function toNutrition(row: DishRow): NutritionPerServing | null {
  if (row.calories === null) return null
  return {
    calories: row.calories,
    proteinGrams: row.proteinGrams,
    fiberGrams: row.fiberGrams,
    isOutdated: row.isNutritionOutdated,
  }
}

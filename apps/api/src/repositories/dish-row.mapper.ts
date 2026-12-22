import type { Dish, NutritionPerServing } from '@dinner-planner/shared/dish'
import type { dishes, dishIngredients, dishSteps, dishTags, ingredients } from '../database/schema'

export interface StoredDish extends Omit<Dish, 'photoUrl'> {
  readonly photoFileName: string | null
}

type DishIngredientRow = typeof dishIngredients.$inferSelect & {
  readonly ingredient: typeof ingredients.$inferSelect
}

type DishRow = typeof dishes.$inferSelect & {
  readonly ingredients: readonly DishIngredientRow[]
  readonly steps: readonly (typeof dishSteps.$inferSelect)[]
  readonly tags: readonly (typeof dishTags.$inferSelect)[]
}

export function toDishColumns(dish: StoredDish): Omit<typeof dishes.$inferInsert, 'createdAt'> {
  return {
    id: dish.id,
    name: dish.name,
    kind: dish.kind,
    status: dish.status,
    photoFileName: dish.photoFileName,
    cookingMinutes: dish.cookingMinutes,
    servings: dish.servings,
    isFavorite: dish.isFavorite,
    isGoodNextDay: dish.isGoodNextDay,
    calories: dish.nutritionPerServing?.calories,
    proteinGrams: dish.nutritionPerServing?.proteinGrams,
    fiberGrams: dish.nutritionPerServing?.fiberGrams,
    isNutritionOutdated: dish.nutritionPerServing?.isOutdated ?? false,
  }
}

export function toStoredDish(row: DishRow): StoredDish {
  return {
    id: row.id,
    name: row.name,
    kind: row.kind,
    status: row.status,
    tags: row.tags.map(({ tag }) => tag),
    photoFileName: row.photoFileName,
    cookingMinutes: row.cookingMinutes,
    servings: row.servings,
    isFavorite: row.isFavorite,
    isGoodNextDay: row.isGoodNextDay,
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

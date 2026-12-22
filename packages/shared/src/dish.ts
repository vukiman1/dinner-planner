import { z } from 'zod'

export const QUICK_DISH_MAX_MINUTES = 30

export enum DishKind {
  Main = 'main',
  Vegetable = 'vegetable',
  Soup = 'soup',
}

export enum DishStatus {
  CanCook = 'can_cook',
  WantToTry = 'want_to_try',
}

export enum DishTag {
  Healthy = 'healthy',
  Oily = 'oily',
  Vegetarian = 'vegetarian',
  Quick = 'quick',
}

const dishIngredientSchema = z.object({
  name: z.string().trim().min(1),
  quantity: z.number().positive().nullable(),
  unit: z.string().trim().min(1).nullable(),
})

const nutritionPerServingSchema = z.object({
  calories: z.number().nonnegative(),
  proteinGrams: z.number().nonnegative().nullable(),
  fiberGrams: z.number().nonnegative().nullable(),
  isOutdated: z.boolean(),
})

export const dishSchema = z.object({
  id: z.uuid(),
  name: z.string().trim().min(1),
  kind: z.enum(DishKind),
  status: z.enum(DishStatus),
  tags: z.array(z.enum(DishTag)),
  photoUrl: z.string().min(1).nullable(),
  cookingMinutes: z.number().int().positive(),
  servings: z.number().int().positive(),
  isFavorite: z.boolean(),
  isGoodNextDay: z.boolean(),
  ingredients: z.array(dishIngredientSchema),
  steps: z.array(z.string().trim().min(1)),
  nutritionPerServing: nutritionPerServingSchema.nullable(),
})

export const newDishSchema = dishSchema.omit({ id: true, photoUrl: true, isFavorite: true })

export const dishFavoriteSchema = dishSchema.pick({ isFavorite: true })

export type DishIngredient = z.infer<typeof dishIngredientSchema>
export type NutritionPerServing = z.infer<typeof nutritionPerServingSchema>
export type Dish = z.infer<typeof dishSchema>
export type NewDish = z.infer<typeof newDishSchema>
export type DishFavorite = z.infer<typeof dishFavoriteSchema>

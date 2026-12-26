import { z } from 'zod'

export enum DishKind {
  Main = 'main',
  Vegetable = 'vegetable',
  Soup = 'soup',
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
  photoUrl: z.string().min(1).nullable(),
  thumbnailUrl: z.string().min(1).nullable(),
  cookingMinutes: z.number().int().positive(),
  ingredients: z.array(dishIngredientSchema),
  steps: z.array(z.string().trim().min(1)),
  nutritionPerServing: nutritionPerServingSchema.nullable(),
})

export const newDishSchema = dishSchema.omit({ id: true, photoUrl: true, thumbnailUrl: true })

export type DishIngredient = z.infer<typeof dishIngredientSchema>
export type NutritionPerServing = z.infer<typeof nutritionPerServingSchema>
export type Dish = z.infer<typeof dishSchema>
export type NewDish = z.infer<typeof newDishSchema>

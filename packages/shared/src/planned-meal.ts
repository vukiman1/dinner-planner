import { z } from 'zod'

export const plannedMealSchema = z.object({
  date: z.iso.date(),
  dishIds: z.array(z.uuid()).min(1),
})

export const mealPlanChangeSchema = z.object({
  date: z.iso.date(),
  dishIds: z.array(z.uuid()),
})

export const dateRangeSchema = z.object({
  from: z.iso.date(),
  to: z.iso.date(),
})

export type PlannedMeal = z.infer<typeof plannedMealSchema>
export type MealPlanChange = z.infer<typeof mealPlanChangeSchema>
export type DateRange = z.infer<typeof dateRangeSchema>

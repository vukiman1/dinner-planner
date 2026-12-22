import type { DateRange, MealPlanChange, PlannedMeal } from '@dinner-planner/shared/planned-meal'
import { asc, between, eq } from 'drizzle-orm'
import type { Database } from '../database/connection'
import { plannedMealDishes } from '../database/schema'

export class PlannedMealRepository {
  constructor(private readonly database: Database) {}

  findBetween({ from, to }: DateRange): PlannedMeal[] {
    const rows = this.database
      .select()
      .from(plannedMealDishes)
      .where(between(plannedMealDishes.date, from, to))
      .orderBy(asc(plannedMealDishes.date), asc(plannedMealDishes.position))
      .all()

    const dishIdsByDate = new Map<string, string[]>()
    for (const { date, dishId } of rows) {
      dishIdsByDate.set(date, [...(dishIdsByDate.get(date) ?? []), dishId])
    }
    return [...dishIdsByDate].map(([date, dishIds]) => ({ date, dishIds }))
  }

  replaceMeals(changes: readonly MealPlanChange[]): void {
    this.database.transaction((transaction) => {
      for (const { date, dishIds } of changes) {
        transaction.delete(plannedMealDishes).where(eq(plannedMealDishes.date, date)).run()
        dishIds.forEach((dishId, position) => {
          transaction.insert(plannedMealDishes).values({ date, position, dishId }).run()
        })
      }
    })
  }
}

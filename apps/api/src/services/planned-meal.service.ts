import type { DateRange, MealPlanChange, PlannedMeal } from '@dinner-planner/shared/planned-meal'
import type { PlannedMealRepository } from '../repositories/planned-meal.repository'
import type { DishService } from './dish.service'

export class PlannedMealService {
  constructor(
    private readonly plannedMealRepository: PlannedMealRepository,
    private readonly dishService: DishService,
  ) {}

  listMeals(range: DateRange): PlannedMeal[] {
    return this.plannedMealRepository.findBetween(range)
  }

  changePlan(changes: readonly MealPlanChange[]): void {
    const dishIds = new Set(changes.flatMap((change) => change.dishIds))
    dishIds.forEach((dishId) => this.dishService.getDish(dishId))
    this.plannedMealRepository.replaceMeals(changes)
  }
}

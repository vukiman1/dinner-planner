import { asc, desc, eq } from 'drizzle-orm'
import type { Database } from '../database/connection'
import { dishes, dishIngredients, dishSteps, ingredients } from '../database/schema'
import { toDishColumns, toStoredDish } from './dish-row.mapper'
import type { StoredDish } from './dish-row.mapper'

type Transaction = Parameters<Parameters<Database['transaction']>[0]>[0]

const DISH_DETAILS = {
  ingredients: { with: { ingredient: true }, orderBy: asc(dishIngredients.position) },
  steps: { orderBy: asc(dishSteps.position) },
} as const

export class DishRepository {
  constructor(private readonly database: Database) {}

  findAll(): StoredDish[] {
    return this.database.query.dishes
      .findMany({ with: DISH_DETAILS, orderBy: desc(dishes.createdAt) })
      .sync()
      .map(toStoredDish)
  }

  findById(id: string): StoredDish | null {
    const row = this.database.query.dishes
      .findFirst({ where: eq(dishes.id, id), with: DISH_DETAILS })
      .sync()
    return row ? toStoredDish(row) : null
  }

  insert(dish: StoredDish): void {
    this.database.transaction((transaction) => {
      transaction
        .insert(dishes)
        .values({ ...toDishColumns(dish), createdAt: new Date() })
        .run()
      insertDishDetails(transaction, dish)
    })
  }

  update(dish: StoredDish): void {
    this.database.transaction((transaction) => {
      transaction.update(dishes).set(toDishColumns(dish)).where(eq(dishes.id, dish.id)).run()
      transaction.delete(dishIngredients).where(eq(dishIngredients.dishId, dish.id)).run()
      transaction.delete(dishSteps).where(eq(dishSteps.dishId, dish.id)).run()
      insertDishDetails(transaction, dish)
    })
  }

  delete(id: string): void {
    this.database.delete(dishes).where(eq(dishes.id, id)).run()
  }
}

function insertDishDetails(transaction: Transaction, dish: StoredDish): void {
  dish.ingredients.forEach(({ name, quantity, unit }, position) => {
    const ingredientId = findOrCreateIngredientId(transaction, name)
    transaction
      .insert(dishIngredients)
      .values({ dishId: dish.id, position, ingredientId, quantity, unit })
      .run()
  })
  dish.steps.forEach((content, position) => {
    transaction.insert(dishSteps).values({ dishId: dish.id, position, content }).run()
  })
}

function findOrCreateIngredientId(transaction: Transaction, name: string): number {
  const normalizedName = name.normalize('NFC').toLocaleLowerCase('vi')
  const existing = transaction
    .select({ id: ingredients.id })
    .from(ingredients)
    .where(eq(ingredients.normalizedName, normalizedName))
    .get()
  if (existing) return existing.id

  return transaction
    .insert(ingredients)
    .values({ name, normalizedName })
    .returning({ id: ingredients.id })
    .get().id
}

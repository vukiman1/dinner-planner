import type { DishKind, DishStatus, DishTag } from '@dinner-planner/shared/dish'
import { relations } from 'drizzle-orm'
import { integer, primaryKey, real, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const dishes = sqliteTable('dishes', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  kind: text('kind').$type<DishKind>().notNull(),
  status: text('status').$type<DishStatus>().notNull(),
  photoFileName: text('photo_file_name'),
  cookingMinutes: integer('cooking_minutes').notNull(),
  servings: integer('servings').notNull(),
  isFavorite: integer('is_favorite', { mode: 'boolean' }).notNull(),
  isGoodNextDay: integer('is_good_next_day', { mode: 'boolean' }).notNull(),
  calories: real('calories'),
  proteinGrams: real('protein_grams'),
  fiberGrams: real('fiber_grams'),
  isNutritionOutdated: integer('is_nutrition_outdated', { mode: 'boolean' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
})

export const ingredients = sqliteTable('ingredients', {
  id: integer('id').primaryKey(),
  name: text('name').notNull(),
  normalizedName: text('normalized_name').notNull().unique(),
})

const dishIdColumn = () =>
  text('dish_id')
    .notNull()
    .references(() => dishes.id, { onDelete: 'cascade' })

export const dishIngredients = sqliteTable(
  'dish_ingredients',
  {
    dishId: dishIdColumn(),
    position: integer('position').notNull(),
    ingredientId: integer('ingredient_id')
      .notNull()
      .references(() => ingredients.id),
    quantity: real('quantity'),
    unit: text('unit'),
  },
  (table) => [primaryKey({ columns: [table.dishId, table.position] })],
)

export const dishSteps = sqliteTable(
  'dish_steps',
  {
    dishId: dishIdColumn(),
    position: integer('position').notNull(),
    content: text('content').notNull(),
  },
  (table) => [primaryKey({ columns: [table.dishId, table.position] })],
)

export const dishTags = sqliteTable(
  'dish_tags',
  {
    dishId: dishIdColumn(),
    tag: text('tag').$type<DishTag>().notNull(),
  },
  (table) => [primaryKey({ columns: [table.dishId, table.tag] })],
)

export const plannedMealDishes = sqliteTable(
  'planned_meal_dishes',
  {
    date: text('date').notNull(),
    position: integer('position').notNull(),
    dishId: dishIdColumn(),
  },
  (table) => [primaryKey({ columns: [table.date, table.position] })],
)

export const dishesRelations = relations(dishes, ({ many }) => ({
  ingredients: many(dishIngredients),
  steps: many(dishSteps),
  tags: many(dishTags),
}))

export const dishIngredientsRelations = relations(dishIngredients, ({ one }) => ({
  dish: one(dishes, { fields: [dishIngredients.dishId], references: [dishes.id] }),
  ingredient: one(ingredients, {
    fields: [dishIngredients.ingredientId],
    references: [ingredients.id],
  }),
}))

export const dishStepsRelations = relations(dishSteps, ({ one }) => ({
  dish: one(dishes, { fields: [dishSteps.dishId], references: [dishes.id] }),
}))

export const dishTagsRelations = relations(dishTags, ({ one }) => ({
  dish: one(dishes, { fields: [dishTags.dishId], references: [dishes.id] }),
}))

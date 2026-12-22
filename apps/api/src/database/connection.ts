import { fileURLToPath } from 'node:url'
import SqliteDatabase from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import type { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import * as schema from './schema'

const MIGRATIONS_DIRECTORY = fileURLToPath(new URL('../../drizzle', import.meta.url))

export type Database = BetterSQLite3Database<typeof schema>

export function openDatabase(filePath: string): Database {
  const client = new SqliteDatabase(filePath)
  client.pragma('journal_mode = WAL')
  client.pragma('foreign_keys = ON')

  const database = drizzle(client, { schema })
  migrate(database, { migrationsFolder: MIGRATIONS_DIRECTORY })
  return database
}

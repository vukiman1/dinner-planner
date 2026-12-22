import { z } from 'zod'

export function jsonField<Schema extends z.ZodType>(schema: Schema) {
  return z
    .string()
    .transform((json, context): unknown => {
      try {
        return JSON.parse(json)
      } catch {
        context.addIssue({ code: 'custom', message: 'Must be valid JSON' })
        return z.NEVER
      }
    })
    .pipe(schema)
}

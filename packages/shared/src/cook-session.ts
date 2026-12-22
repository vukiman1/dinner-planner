import { z } from 'zod'

export enum CookSessionStatus {
  Planned = 'planned',
  Cooked = 'cooked',
  Skipped = 'skipped',
}

export const cookSessionSchema = z.object({
  id: z.uuid(),
  date: z.iso.date(),
  status: z.enum(CookSessionStatus),
  dinnerServings: z.number().int().positive(),
  lunchServings: z.number().int().nonnegative(),
  dishIds: z.array(z.uuid()).min(1),
})

export type CookSession = z.infer<typeof cookSessionSchema>

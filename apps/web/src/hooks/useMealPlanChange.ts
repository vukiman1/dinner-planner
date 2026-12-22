import type { MealPlanChange } from '@dinner-planner/shared/planned-meal'
import { useState } from 'react'
import { useRevalidator } from 'react-router-dom'
import { toast } from 'sonner'
import { changeMealPlan } from '@/api/planned-meal.api'

interface MealPlanChangeControls {
  readonly isSaving: boolean
  readonly saveChanges: (changes: readonly MealPlanChange[]) => Promise<void>
}

export function useMealPlanChange(): MealPlanChangeControls {
  const { revalidate } = useRevalidator()
  const [isSaving, setIsSaving] = useState(false)

  async function saveChanges(changes: readonly MealPlanChange[]): Promise<void> {
    setIsSaving(true)
    try {
      await changeMealPlan(changes)
      await revalidate()
    } catch (error) {
      console.error(error)
      toast.error('Chưa lưu được lịch, bạn thử lại nhé.')
    } finally {
      setIsSaving(false)
    }
  }

  return { isSaving, saveChanges }
}

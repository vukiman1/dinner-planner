import type { MealPlanChange } from '@dinner-planner/shared/planned-meal'
import type { ReactElement } from 'react'
import { useLoaderData, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Page } from '@/components/layout/Page'
import { MealPlanSheet } from '@/components/week/MealPlanSheet'
import { WeekDayRow } from '@/components/week/WeekDayRow'
import { WeekNavigator } from '@/components/week/WeekNavigator'
import { PAGE_TITLES } from '@/config/page-titles'
import { useMealPlanChange } from '@/hooks/useMealPlanChange'
import { useSheet } from '@/hooks/useSheet'
import { useToday } from '@/hooks/useToday'
import { findDishesByIds } from '@/lib/find-dishes-by-ids'
import { formatWeekday } from '@/lib/format-date'
import { parseIsoDate, toIsoDate } from '@/lib/iso-date'
import { planEmptyDays } from '@/lib/plan-empty-days'
import { WEEK_PARAM } from '@/loaders/week.loader'
import type { loadWeek } from '@/loaders/week.loader'

export function WeekPage(): ReactElement {
  const { weekDates, dishes, plannedMeals } = useLoaderData<typeof loadWeek>()
  const [, setSearchParams] = useSearchParams()
  const { isSaving, saveChanges } = useMealPlanChange()
  const sheet = useSheet<MealPlanChange>()
  const today = toIsoDate(useToday())

  const dishIdsByDate = new Map(plannedMeals.map(({ date, dishIds }) => [date, dishIds]))
  const emptyDates = weekDates.filter((date) => date >= today && !dishIdsByDate.has(date))

  function showWeek(date: string): void {
    setSearchParams({ [WEEK_PARAM]: date }, { replace: true, preventScrollReset: true })
  }

  function saveMeal(change: MealPlanChange): void {
    sheet.close()
    void saveChanges([change])
  }

  async function clearMeal(plannedMeal: MealPlanChange): Promise<void> {
    const isCleared = await saveChanges([{ date: plannedMeal.date, dishIds: [] }])
    if (!isCleared) return
    toast(`Đã xóa bữa ${formatWeekday(parseIsoDate(plannedMeal.date))}`, {
      action: { label: 'Hoàn tác', onClick: () => void saveChanges([plannedMeal]) },
    })
  }

  function fillEmptyDays(): void {
    const seed = crypto.randomUUID()
    const changes = planEmptyDays({ emptyDates, plannedMeals, dishes, seed })
    if (changes.length === 0) {
      toast('Chưa có món chính nào để gợi ý.')
      return
    }
    void saveChanges(changes)
  }

  return (
    <Page title={PAGE_TITLES.week}>
      <WeekNavigator weekDates={weekDates} onChange={showWeek} />
      <ul className="reveal-list flex flex-col gap-2">
        {weekDates.map((date) => {
          const dishIds = dishIdsByDate.get(date) ?? []
          return (
            <li key={`${date}:${dishIds.length > 0}`}>
              <WeekDayRow
                date={date}
                isToday={date === today}
                dishes={findDishesByIds(dishes, dishIds)}
                onEdit={() => sheet.open({ date, dishIds })}
                onClear={() => void clearMeal({ date, dishIds })}
              />
            </li>
          )
        })}
      </ul>
      {emptyDates.length > 0 && (
        <button
          type="button"
          disabled={isSaving}
          onClick={fillEmptyDays}
          className="button-primary mt-5 w-full"
        >
          {isSaving ? 'Đang lưu...' : 'Gợi ý cho ngày trống'}
        </button>
      )}
      <MealPlanSheet sheet={sheet} dishes={dishes} onSave={saveMeal} />
    </Page>
  )
}

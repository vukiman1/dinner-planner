import { useEffect } from 'react'
import { useRevalidator } from 'react-router-dom'
import { useToday } from '@/hooks/useToday'
import { toIsoDate } from '@/lib/iso-date'

export function useReloadOnNewDay(loadedDate: string): void {
  const today = toIsoDate(useToday())
  const { revalidate } = useRevalidator()

  useEffect(() => {
    if (loadedDate !== today) void revalidate()
  }, [loadedDate, today, revalidate])
}

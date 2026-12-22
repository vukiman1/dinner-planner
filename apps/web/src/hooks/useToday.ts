import { useEffect, useState } from 'react'

export function useToday(): Date {
  const [today, setToday] = useState<Date>(() => new Date())

  useEffect(() => {
    function refreshWhenVisible(): void {
      if (document.visibilityState === 'visible') setToday(new Date())
    }

    document.addEventListener('visibilitychange', refreshWhenVisible)
    return () => document.removeEventListener('visibilitychange', refreshWhenVisible)
  }, [])

  return today
}

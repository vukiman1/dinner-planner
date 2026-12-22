import { useEffect, useState } from 'react'
import { useLocation, useNavigation } from 'react-router-dom'

const SLOW_NAVIGATION_MS = 150

export function useSlowNavigationPathname(): string | undefined {
  const { pathname } = useLocation()
  const navigation = useNavigation()
  const [isSlow, setIsSlow] = useState(false)
  const isNavigating = navigation.state !== 'idle'

  useEffect(() => {
    if (!isNavigating) return
    const timer = setTimeout(() => setIsSlow(true), SLOW_NAVIGATION_MS)
    return () => {
      clearTimeout(timer)
      setIsSlow(false)
    }
  }, [isNavigating])

  const nextPathname = navigation.location?.pathname
  return isSlow && nextPathname !== pathname ? nextPathname : undefined
}

import { useLocation, useNavigation } from 'react-router-dom'

/** The page being loaded, or undefined when the current page stays open. */
export function useNextPathname(): string | undefined {
  const { pathname } = useLocation()
  const nextPathname = useNavigation().location?.pathname
  return nextPathname === pathname ? undefined : nextPathname
}

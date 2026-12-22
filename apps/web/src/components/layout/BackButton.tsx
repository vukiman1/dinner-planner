import { CaretLeftIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { useLocation, useNavigate, useNavigation } from 'react-router-dom'
import { ICON_SIZES } from '@/config/icon-sizes'

const INITIAL_LOCATION_KEY = 'default'

interface BackButtonProps {
  readonly fallbackPath: string
}

export function BackButton({ fallbackPath }: BackButtonProps): ReactElement {
  const navigate = useNavigate()
  const location = useLocation()
  const isNextPageLoading = useNavigation().state !== 'idle'

  function goBack(): void {
    if (isNextPageLoading) {
      void navigate(location, { replace: true })
      return
    }
    if (location.key === INITIAL_LOCATION_KEY) {
      void navigate(fallbackPath, { replace: true })
      return
    }
    void navigate(-1)
  }

  return (
    <button
      type="button"
      aria-label="Quay lại"
      onClick={goBack}
      className="glass-pill relative flex size-10 shrink-0 items-center justify-center after:absolute after:-inset-1"
    >
      <CaretLeftIcon aria-hidden weight="bold" size={ICON_SIZES.medium} />
    </button>
  )
}

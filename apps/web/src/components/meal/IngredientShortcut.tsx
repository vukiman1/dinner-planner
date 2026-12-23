import { LeafIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ROUTE_PATHS } from '@/config/route-paths'

export function IngredientShortcut(): ReactElement {
  return (
    <div className="pointer-events-none sticky bottom-above-navbar mt-auto -mb-5 flex justify-center pt-6 before:absolute before:-inset-x-5 before:top-0 before:-bottom-above-navbar before:bg-[linear-gradient(#edece900,#edece98c_25%,#ececebf5_44%,#dce3ef)]">
      <Link
        to={ROUTE_PATHS.ingredients}
        className="pressable-button glass-pill pointer-events-auto relative flex h-11.75 items-center gap-2 px-4.5 text-[0.9375rem] font-semibold"
      >
        <LeafIcon aria-hidden size={ICON_SIZES.medium} className="text-brand" />
        Đang có nguyên liệu?
      </Link>
    </div>
  )
}

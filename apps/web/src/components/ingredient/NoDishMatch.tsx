import { BowlFoodIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ROUTE_PATHS } from '@/config/route-paths'

export function NoDishMatch(): ReactElement {
  return (
    <div className="flex flex-col gap-3">
      <div className="glass-card flex h-30 flex-col items-center justify-center gap-3 rounded-3xl">
        <BowlFoodIcon aria-hidden size={ICON_SIZES.large} className="text-brand" />
        <h2 className="font-semibold">Chưa có món phù hợp</h2>
      </div>
      <ButtonLink to={ROUTE_PATHS.newDish}>Thêm món</ButtonLink>
    </div>
  )
}

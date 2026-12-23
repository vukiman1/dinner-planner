import type { Dish } from '@dinner-planner/shared/dish'
import { TrashIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import type { ReactElement } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { deleteDish } from '@/api/dish.api'
import { GlassButton } from '@/components/ui/GlassButton'
import { Sheet } from '@/components/ui/Sheet'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ROUTE_PATHS } from '@/config/route-paths'

interface DeleteDishButtonProps {
  readonly dish: Dish
}

export function DeleteDishButton({ dish }: DeleteDishButtonProps): ReactElement {
  const navigate = useNavigate()
  const [isConfirming, setIsConfirming] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  async function confirmDelete(): Promise<void> {
    setIsDeleting(true)
    try {
      await deleteDish(dish.id)
      toast.success(`Đã xóa ${dish.name}`)
      await navigate(ROUTE_PATHS.library, { replace: true })
    } catch (error) {
      console.error(error)
      toast.error('Chưa xóa được món, bạn thử lại nhé.')
      setIsDeleting(false)
    }
  }

  return (
    <>
      <GlassButton isRound accessibleLabel="Xóa món" onClick={() => setIsConfirming(true)}>
        <TrashIcon aria-hidden size={ICON_SIZES.medium} />
      </GlassButton>
      <Sheet
        isCompact
        isOpen={isConfirming}
        title={`Xóa ${dish.name}?`}
        onClose={() => setIsConfirming(false)}
      >
        <p className="text-ink-soft">
          Món sẽ mất khỏi thư viện và các bữa đã lên lịch. Không khôi phục lại được.
        </p>
        <div className="grid grid-cols-2 gap-3 pt-2 pb-safe-bottom">
          <button type="button" onClick={() => setIsConfirming(false)} className="button-secondary">
            Giữ lại
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => void confirmDelete()}
            className="button-primary bg-danger"
          >
            {isDeleting ? 'Đang xóa...' : 'Xóa món'}
          </button>
        </div>
      </Sheet>
    </>
  )
}

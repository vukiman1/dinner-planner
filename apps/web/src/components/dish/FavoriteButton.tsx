import type { Dish } from '@dinner-planner/shared/dish'
import { HeartIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import type { ReactElement } from 'react'
import { useRevalidator } from 'react-router-dom'
import { toast } from 'sonner'
import { updateDishFavorite } from '@/api/dish.api'
import { ICON_SIZES } from '@/config/icon-sizes'

interface FavoriteButtonProps {
  readonly dish: Dish
}

export function FavoriteButton({ dish }: FavoriteButtonProps): ReactElement {
  const [isSaving, setIsSaving] = useState(false)
  const revalidator = useRevalidator()

  async function toggleFavorite(): Promise<void> {
    setIsSaving(true)
    try {
      await updateDishFavorite(dish.id, !dish.isFavorite)
      await revalidator.revalidate()
    } catch (error) {
      console.error(error)
      toast.error('Chưa lưu được yêu thích, bạn thử lại nhé.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <button
      type="button"
      aria-label={`Yêu thích ${dish.name}`}
      aria-pressed={dish.isFavorite}
      disabled={isSaving}
      onClick={() => void toggleFavorite()}
      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-canvas/90"
    >
      <HeartIcon
        aria-hidden
        size={ICON_SIZES.medium}
        weight={dish.isFavorite ? 'fill' : 'regular'}
        className={dish.isFavorite ? 'text-danger' : undefined}
      />
    </button>
  )
}

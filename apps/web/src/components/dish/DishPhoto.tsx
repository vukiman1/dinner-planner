import type { Dish } from '@dinner-planner/shared/dish'
import { CookingPotIcon } from '@phosphor-icons/react'
import clsx from 'clsx'
import { useState } from 'react'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

enum PhotoStatus {
  Loading = 'loading',
  Loaded = 'loaded',
  Failed = 'failed',
}

interface DishPhotoProps {
  readonly dish: Dish
}

export function DishPhoto({ dish }: DishPhotoProps): ReactElement {
  const [status, setStatus] = useState(PhotoStatus.Loading)
  const isLoading = status === PhotoStatus.Loading

  function showCachedPhoto(image: HTMLImageElement | null): void {
    if (image?.complete && image.naturalWidth > 0) setStatus(PhotoStatus.Loaded)
  }

  if (!dish.photoUrl || status === PhotoStatus.Failed) {
    return (
      <span className="flex size-full items-center justify-center bg-brand-soft text-brand">
        <CookingPotIcon aria-hidden size={ICON_SIZES.large} />
      </span>
    )
  }

  return (
    <span className={clsx('block size-full', isLoading && 'bg-ink/8')}>
      <img
        ref={showCachedPhoto}
        src={dish.photoUrl}
        alt={dish.name}
        loading="lazy"
        decoding="async"
        onLoad={() => setStatus(PhotoStatus.Loaded)}
        onError={() => setStatus(PhotoStatus.Failed)}
        className={clsx(
          'size-full object-cover transition-opacity duration-300 motion-reduce:transition-none',
          isLoading && 'opacity-0',
        )}
      />
    </span>
  )
}

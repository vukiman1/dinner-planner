import type { ReactElement } from 'react'
import { useLoaderData } from 'react-router-dom'
import { DeleteDishButton } from '@/components/dish/DeleteDishButton'
import { DishFacts } from '@/components/dish/DishFacts'
import { DishPhoto } from '@/components/dish/DishPhoto'
import { DishRecipe } from '@/components/dish/DishRecipe'
import { PhotoPage } from '@/components/layout/PhotoPage'
import { ROUTE_PATHS } from '@/config/route-paths'
import type { loadDish } from '@/loaders/dish.loader'

export function DishPage(): ReactElement {
  const dish = useLoaderData<typeof loadDish>()

  return (
    <PhotoPage
      photo={<DishPhoto isFullSize dish={dish} />}
      backFallbackPath={ROUTE_PATHS.library}
      action={<DeleteDishButton dish={dish} />}
    >
      <header>
        <h1 className="text-[1.625rem] leading-tight font-bold wrap-break-word">{dish.name}</h1>
        <DishFacts dish={dish} />
      </header>
      <DishRecipe dish={dish} />
    </PhotoPage>
  )
}

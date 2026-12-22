import type { ReactElement } from 'react'
import { useLoaderData } from 'react-router-dom'
import { DishFacts } from '@/components/dish/DishFacts'
import { DishLabels } from '@/components/dish/DishLabels'
import { DishPhoto } from '@/components/dish/DishPhoto'
import { DishRecipe } from '@/components/dish/DishRecipe'
import { FavoriteButton } from '@/components/dish/FavoriteButton'
import { Page } from '@/components/layout/Page'
import { ROUTE_PATHS } from '@/config/route-paths'
import type { loadDish } from '@/loaders/dish.loader'

export function DishPage(): ReactElement {
  const dish = useLoaderData<typeof loadDish>()

  return (
    <Page
      title={dish.name}
      backFallbackPath={ROUTE_PATHS.library}
      action={<FavoriteButton dish={dish} />}
    >
      <div className="aspect-video overflow-hidden rounded-2xl">
        <DishPhoto dish={dish} />
      </div>
      <DishFacts dish={dish} />
      <DishLabels dish={dish} />
      <DishRecipe dish={dish} />
    </Page>
  )
}

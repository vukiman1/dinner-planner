import type { NewDish } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { generatePath, useLoaderData, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { createDish } from '@/api/dish.api'
import type { fetchDishes } from '@/api/dish.api'
import { DishForm } from '@/components/dish-form/DishForm'
import { Page } from '@/components/layout/Page'
import { PAGE_TITLES } from '@/config/page-titles'
import { ROUTE_PATHS } from '@/config/route-paths'

export function NewDishPage(): ReactElement {
  const dishes = useLoaderData<typeof fetchDishes>()
  const navigate = useNavigate()

  const ingredientNames = new Set(
    dishes.flatMap(({ ingredients }) => ingredients.map(({ name }) => name)),
  )

  async function saveDish(newDish: NewDish, photo: Blob | null): Promise<void> {
    try {
      const dish = await createDish(newDish, photo)
      toast.success(`Đã lưu ${dish.name}`)
      await navigate(generatePath(ROUTE_PATHS.dish, { dishId: dish.id }), { replace: true })
    } catch (error) {
      console.error(error)
      toast.error('Chưa lưu được món, bạn thử lại nhé.')
    }
  }

  return (
    <Page title={PAGE_TITLES.newDish} backFallbackPath={ROUTE_PATHS.library}>
      <DishForm suggestedIngredientNames={[...ingredientNames]} onSubmit={saveDish} />
    </Page>
  )
}

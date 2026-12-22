import { randomUUID } from 'node:crypto'
import { API_PATHS } from '@dinner-planner/shared/api-paths'
import { DishTag, QUICK_DISH_MAX_MINUTES } from '@dinner-planner/shared/dish'
import type { Dish, NewDish } from '@dinner-planner/shared/dish'
import type { DishRepository } from '../repositories/dish.repository'
import type { StoredDish } from '../repositories/dish-row.mapper'
import type { PhotoService } from './photo.service'

export class DishNotFoundError extends Error {
  constructor(id: string) {
    super(`Dish ${id} does not exist`)
    this.name = 'DishNotFoundError'
  }
}

export class DishService {
  constructor(
    private readonly dishRepository: DishRepository,
    private readonly photoService: PhotoService,
  ) {}

  listDishes(): Dish[] {
    return this.dishRepository.findAll().map(toDish)
  }

  getDish(id: string): Dish {
    const dish = this.dishRepository.findById(id)
    if (!dish) throw new DishNotFoundError(id)
    return toDish(dish)
  }

  async createDish(newDish: NewDish, photo: Buffer | null): Promise<Dish> {
    const id = randomUUID()
    const photoFileName = photo ? await this.photoService.savePhoto(photo) : null

    try {
      this.dishRepository.insert({
        ...newDish,
        id,
        photoFileName,
        isFavorite: false,
        tags: resolveTags(newDish),
      })
    } catch (error) {
      if (photoFileName) await this.photoService.removePhoto(photoFileName)
      throw error
    }

    return this.getDish(id)
  }

  setFavorite(id: string, isFavorite: boolean): Dish {
    this.dishRepository.updateFavorite(id, isFavorite)
    return this.getDish(id)
  }
}

function resolveTags({ tags, cookingMinutes }: NewDish): DishTag[] {
  const resolvedTags = new Set(tags)
  if (cookingMinutes <= QUICK_DISH_MAX_MINUTES) resolvedTags.add(DishTag.Quick)
  else resolvedTags.delete(DishTag.Quick)
  return [...resolvedTags]
}

function toDish({ photoFileName, ...dish }: StoredDish): Dish {
  return { ...dish, photoUrl: photoFileName && `${API_PATHS.photos}/${photoFileName}` }
}

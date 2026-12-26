import { randomUUID } from 'node:crypto'
import { API_PATHS } from '@dinner-planner/shared/api-paths'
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
    return toDish(this.getStoredDish(id))
  }

  async createDish(newDish: NewDish, photo: Buffer | null): Promise<Dish> {
    const id = randomUUID()
    const photoFileName = photo ? await this.photoService.savePhoto(photo) : null

    try {
      this.dishRepository.insert({ ...newDish, id, photoFileName })
    } catch (error) {
      if (photoFileName) await this.photoService.removePhoto(photoFileName)
      throw error
    }

    return this.getDish(id)
  }

  async updateDish(id: string, changedDish: NewDish, newPhoto: Buffer | null): Promise<Dish> {
    const { photoFileName: oldPhotoFileName } = this.getStoredDish(id)
    const newPhotoFileName = newPhoto ? await this.photoService.savePhoto(newPhoto) : null

    try {
      this.dishRepository.update({
        ...changedDish,
        id,
        photoFileName: newPhotoFileName ?? oldPhotoFileName,
      })
    } catch (error) {
      if (newPhotoFileName) await this.photoService.removePhoto(newPhotoFileName)
      throw error
    }

    if (newPhotoFileName && oldPhotoFileName) await this.photoService.removePhoto(oldPhotoFileName)
    return this.getDish(id)
  }

  async deleteDish(id: string): Promise<void> {
    const { photoFileName } = this.getStoredDish(id)
    this.dishRepository.delete(id)
    if (photoFileName) await this.photoService.removePhoto(photoFileName)
  }

  private getStoredDish(id: string): StoredDish {
    const dish = this.dishRepository.findById(id)
    if (!dish) throw new DishNotFoundError(id)
    return dish
  }
}

function toDish({ photoFileName, ...dish }: StoredDish): Dish {
  const photoUrl = photoFileName && `${API_PATHS.photos}/${photoFileName}`
  return { ...dish, photoUrl, thumbnailUrl: photoUrl && `${photoUrl}/thumbnail` }
}

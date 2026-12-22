import { randomUUID } from 'node:crypto'
import type { PhotoStorage } from '../storage/photo-storage'

const JPEG_SIGNATURE = Buffer.from([0xff, 0xd8, 0xff])
const PHOTO_FILE_NAME_PATTERN = /^[\da-f-]{36}\.jpg$/

export class UnsupportedPhotoError extends Error {
  constructor() {
    super('Photo must be a JPEG image')
    this.name = 'UnsupportedPhotoError'
  }
}

export class PhotoNotFoundError extends Error {
  constructor(fileName: string) {
    super(`Photo ${fileName} does not exist`)
    this.name = 'PhotoNotFoundError'
  }
}

export class PhotoService {
  constructor(private readonly photoStorage: PhotoStorage) {}

  async savePhoto(photo: Buffer): Promise<string> {
    if (!photo.subarray(0, JPEG_SIGNATURE.length).equals(JPEG_SIGNATURE)) {
      throw new UnsupportedPhotoError()
    }

    const fileName = `${randomUUID()}.jpg`
    await this.photoStorage.write(fileName, photo)
    return fileName
  }

  async getPhoto(fileName: string): Promise<Buffer> {
    const photo = PHOTO_FILE_NAME_PATTERN.test(fileName)
      ? await this.photoStorage.read(fileName)
      : null
    if (!photo) throw new PhotoNotFoundError(fileName)
    return photo
  }

  async removePhoto(fileName: string): Promise<void> {
    await this.photoStorage.remove(fileName)
  }
}

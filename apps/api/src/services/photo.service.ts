import { randomUUID } from 'node:crypto'
import sharp from 'sharp'
import type { PhotoStorage } from '../storage/photo-storage'

export const PHOTO_CONTENT_TYPE = 'image/jpeg'
export const THUMBNAIL_CONTENT_TYPE = 'image/webp'

const JPEG_SIGNATURE = Buffer.from([0xff, 0xd8, 0xff])
/** Sharp on the widest card of a phone with a 3x screen. */
const THUMBNAIL_MAX_DIMENSION = 480
const THUMBNAIL_QUALITY = 75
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
    await this.photoStorage.write(fileName, photo, PHOTO_CONTENT_TYPE)
    return fileName
  }

  async getPhoto(fileName: string): Promise<Buffer> {
    const photo = PHOTO_FILE_NAME_PATTERN.test(fileName)
      ? await this.photoStorage.read(fileName)
      : null
    if (!photo) throw new PhotoNotFoundError(fileName)
    return photo
  }

  /** Photos uploaded before thumbnails existed get theirs on the first request. */
  async getThumbnail(photoFileName: string): Promise<Buffer> {
    if (!PHOTO_FILE_NAME_PATTERN.test(photoFileName)) throw new PhotoNotFoundError(photoFileName)

    const thumbnailFileName = toThumbnailFileName(photoFileName)
    const storedThumbnail = await this.photoStorage.read(thumbnailFileName)
    if (storedThumbnail) return storedThumbnail

    const thumbnail = await createThumbnail(await this.getPhoto(photoFileName))
    try {
      await this.photoStorage.write(thumbnailFileName, thumbnail, THUMBNAIL_CONTENT_TYPE)
    } catch (error) {
      // The next request creates it again.
      console.error(error)
    }
    return thumbnail
  }

  async removePhoto(fileName: string): Promise<void> {
    await Promise.all([
      this.photoStorage.remove(fileName),
      this.photoStorage.remove(toThumbnailFileName(fileName)),
    ])
  }
}

function toThumbnailFileName(photoFileName: string): string {
  return photoFileName.replace(/\.jpg$/, '.thumbnail.webp')
}

function createThumbnail(photo: Buffer): Promise<Buffer> {
  return sharp(photo)
    .autoOrient()
    .resize({
      width: THUMBNAIL_MAX_DIMENSION,
      height: THUMBNAIL_MAX_DIMENSION,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({ quality: THUMBNAIL_QUALITY })
    .toBuffer()
}

const MAX_PHOTO_DIMENSION = 1280
const PHOTO_QUALITY = 0.82
const PHOTO_MIME_TYPE = 'image/jpeg'

class PhotoCompressionError extends Error {
  constructor(fileName: string, options?: ErrorOptions) {
    super(`Could not convert "${fileName}" to JPEG`, options)
    this.name = 'PhotoCompressionError'
  }
}

export async function compressPhoto(file: File): Promise<Blob> {
  const image = await createImageBitmap(file).catch((error: unknown) => {
    throw new PhotoCompressionError(file.name, { cause: error })
  })
  const scale = Math.min(1, MAX_PHOTO_DIMENSION / Math.max(image.width, image.height))

  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)

  const context = canvas.getContext('2d')
  if (!context) throw new PhotoCompressionError(file.name)
  context.fillStyle = 'white'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()

  const photo = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, PHOTO_MIME_TYPE, PHOTO_QUALITY)
  })
  if (!photo) throw new PhotoCompressionError(file.name)
  return photo
}

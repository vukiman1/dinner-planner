import { CameraPlusIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import type { ChangeEvent, ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'
import { compressPhoto } from '@/lib/compress-photo'

interface PhotoFieldProps {
  readonly onChange: (photo: Blob) => void
}

export function PhotoField({ onChange }: PhotoFieldProps): ReactElement {
  const [hasError, setHasError] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  useEffect(() => {
    if (!previewUrl) return
    return () => URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  async function selectPhoto(event: ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const photo = await compressPhoto(file)
      setPreviewUrl(URL.createObjectURL(photo))
      onChange(photo)
      setHasError(false)
    } catch (error) {
      console.error(error)
      setHasError(true)
    }
  }

  return (
    <div>
      <label className="flex aspect-video cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-dashed border-line text-ink-soft has-focus-visible:outline-2 has-focus-visible:outline-brand">
        {previewUrl ? (
          <img src={previewUrl} alt="Ảnh món đã chọn" className="size-full object-cover" />
        ) : (
          <>
            <CameraPlusIcon aria-hidden size={ICON_SIZES.large} />
            Thêm ảnh
          </>
        )}
        <input
          type="file"
          accept="image/*"
          aria-label="Ảnh món"
          onChange={(event) => void selectPhoto(event)}
          className="sr-only"
        />
      </label>
      {hasError && (
        <p role="alert" className="field-error">
          Không đọc được ảnh này, bạn chọn ảnh khác nhé.
        </p>
      )}
    </div>
  )
}

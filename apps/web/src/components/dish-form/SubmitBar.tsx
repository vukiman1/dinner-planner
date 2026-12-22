import type { ReactElement } from 'react'

interface SubmitBarProps {
  readonly isSaving: boolean
  readonly hasErrors: boolean
}

export function SubmitBar({ isSaving, hasErrors }: SubmitBarProps): ReactElement {
  return (
    <div className="sticky bottom-0 -mx-5 mt-auto -mb-8 bg-linear-to-t from-canvas from-80% to-transparent px-5 pt-8 pb-safe-bottom">
      {hasErrors && (
        <p role="alert" className="mb-2 text-center text-sm text-danger">
          Còn mục chưa đúng, bạn xem lại phía trên.
        </p>
      )}
      <button type="submit" disabled={isSaving} className="button-primary w-full">
        {isSaving ? 'Đang lưu...' : 'Lưu món'}
      </button>
    </div>
  )
}

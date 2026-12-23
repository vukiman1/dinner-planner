import { XIcon } from '@phosphor-icons/react'
import clsx from 'clsx'
import { useEffect, useId, useRef } from 'react'
import type { MouseEvent, ReactElement, ReactNode } from 'react'
import { GlassButton } from '@/components/ui/GlassButton'
import { ICON_SIZES } from '@/config/icon-sizes'
import { useDragToClose } from '@/hooks/useDragToClose'

interface SheetProps {
  readonly isOpen: boolean
  readonly title: string
  readonly isCompact?: boolean
  readonly onClose: () => void
  readonly children: ReactNode
}

export function Sheet({
  isOpen,
  title,
  isCompact = false,
  onClose,
  children,
}: SheetProps): ReactElement {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const dragHandlers = useDragToClose(dialogRef, onClose)

  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog?.open) dialog?.showModal()
    if (!isOpen) dialog?.close()
  }, [isOpen])

  function closeFromBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={closeFromBackdrop}
      className={clsx(
        'sheet mx-auto mt-auto mb-0 max-h-none w-full max-w-md overflow-hidden rounded-t-4xl text-ink page-background',
        !isCompact && 'h-[86dvh]',
      )}
    >
      <div className="flex h-full flex-col gap-3 px-5">
        <header {...dragHandlers} className="-mx-5 shrink-0 touch-none px-5 pt-2.5">
          <span aria-hidden className="mx-auto mb-3 block h-1.25 w-10 rounded-full bg-ink/20" />
          <div className="flex items-center justify-between gap-3">
            <h2
              id={titleId}
              className="min-w-0 text-[1.375rem] leading-tight font-bold wrap-break-word"
            >
              {title}
            </h2>
            <GlassButton isRound accessibleLabel="Đóng" onClick={onClose}>
              <XIcon aria-hidden size={ICON_SIZES.small} weight="bold" />
            </GlassButton>
          </div>
        </header>
        {children}
      </div>
    </dialog>
  )
}

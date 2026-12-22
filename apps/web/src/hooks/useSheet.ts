import { useState } from 'react'

interface SheetContent<Content> {
  readonly key: number
  readonly value: Content
}

export interface SheetState<Content> {
  readonly content: SheetContent<Content> | null
  readonly isOpen: boolean
  readonly open: (value: Content) => void
  readonly close: () => void
}

export function useSheet<Content>(): SheetState<Content> {
  const [content, setContent] = useState<SheetContent<Content> | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  function open(value: Content): void {
    setContent({ key: (content?.key ?? 0) + 1, value })
    setIsOpen(true)
  }

  function close(): void {
    setIsOpen(false)
  }

  return { content, isOpen, open, close }
}

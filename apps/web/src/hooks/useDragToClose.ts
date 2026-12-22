import { useRef } from 'react'
import type { PointerEvent, RefObject } from 'react'

const CLOSE_DISTANCE_PX = 100

interface DragHandlers {
  readonly onPointerDown: (event: PointerEvent) => void
  readonly onPointerMove: (event: PointerEvent) => void
  readonly onPointerUp: (event: PointerEvent) => void
  readonly onPointerCancel: () => void
}

export function useDragToClose(
  panelRef: RefObject<HTMLElement | null>,
  onClose: () => void,
): DragHandlers {
  const startYRef = useRef<number | null>(null)

  function movePanel(distance: number): void {
    if (!panelRef.current) return
    panelRef.current.style.transition = 'none'
    panelRef.current.style.transform = `translateY(${distance}px)`
  }

  function releasePanel(): void {
    startYRef.current = null
    panelRef.current?.style.removeProperty('transition')
    panelRef.current?.style.removeProperty('transform')
  }

  function getDragDistance(event: PointerEvent): number {
    return startYRef.current === null ? 0 : Math.max(0, event.clientY - startYRef.current)
  }

  return {
    onPointerDown: (event) => {
      if (event.target instanceof Element && event.target.closest('button')) return
      startYRef.current = event.clientY
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove: (event) => {
      if (startYRef.current !== null) movePanel(getDragDistance(event))
    },
    onPointerUp: (event) => {
      const isFarEnough = getDragDistance(event) > CLOSE_DISTANCE_PX
      releasePanel()
      if (isFarEnough) onClose()
    },
    onPointerCancel: releasePanel,
  }
}

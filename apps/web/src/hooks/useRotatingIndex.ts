import { useEffect, useState } from 'react'

interface RotatingIndex {
  readonly index: number
  readonly pause: () => void
  readonly resume: () => void
}

export function useRotatingIndex(length: number, intervalMs: number): RotatingIndex {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * length))
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => setIndex((current) => (current + 1) % length), intervalMs)
    return () => clearInterval(timer)
  }, [isPaused, length, intervalMs])

  return { index, pause: () => setIsPaused(true), resume: () => setIsPaused(false) }
}

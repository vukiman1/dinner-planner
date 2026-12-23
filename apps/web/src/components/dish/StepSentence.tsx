import { FlameIcon, TimerIcon } from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import clsx from 'clsx'
import type { ReactElement } from 'react'
import { StepPartKind } from '@/lib/parse-step'
import type { StepPart } from '@/lib/parse-step'

interface HighlightStyle {
  readonly icon: Icon
  readonly className: string
}

const HIGHLIGHT_STYLES: Readonly<Record<StepPartKind, HighlightStyle | null>> = {
  [StepPartKind.Text]: null,
  [StepPartKind.Time]: { icon: TimerIcon, className: 'bg-brand-soft text-brand' },
  [StepPartKind.Heat]: { icon: FlameIcon, className: 'bg-heat-soft text-heat' },
}

interface StepSentenceProps {
  readonly parts: readonly StepPart[]
}

export function StepSentence({ parts }: StepSentenceProps): ReactElement {
  return <p className="wrap-break-word">{parts.map(renderPart)}</p>
}

function renderPart({ kind, text }: StepPart, index: number): ReactElement | string {
  const style = HIGHLIGHT_STYLES[kind]
  if (!style) return text

  return (
    <strong
      key={`${index}-${text}`}
      className={clsx('rounded-md px-1.5 py-0.5 font-semibold whitespace-nowrap', style.className)}
    >
      <style.icon aria-hidden weight="bold" className="mr-1 inline size-[1em] align-[-0.125em]" />
      {text}
    </strong>
  )
}

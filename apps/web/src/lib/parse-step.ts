export enum StepPartKind {
  Text = 'text',
  Time = 'time',
  Heat = 'heat',
}

export interface StepPart {
  readonly kind: StepPartKind
  readonly text: string
}

const SENTENCE_BREAK = /(?<=[.!?])\s+|\n+/u
const TIME = /\d+(?:[,/]\d+)?(?:\s*[–-]\s*\d+)?\s*(?:phút|giây|tiếng|giờ)(?!\p{L})/iu
const HEAT =
  /(?<!\p{L})(?:lửa\s+(?:vừa\s+to|vừa\s+nhỏ|to|lớn|vừa|nhỏ)|(?:nhỏ|to)\s+lửa)(?!\p{L})|\d+(?:\s*[–-]\s*\d+)?\s*°C/iu
const HIGHLIGHT = new RegExp(`(?<time>${TIME.source})|(?<heat>${HEAT.source})`, 'giu')

export function parseStep(step: string): StepPart[][] {
  return step
    .split(SENTENCE_BREAK)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence !== '')
    .map(parseSentence)
}

function parseSentence(sentence: string): StepPart[] {
  const parts: StepPart[] = []
  let textStart = 0

  for (const match of sentence.matchAll(HIGHLIGHT)) {
    if (match.index > textStart) {
      parts.push({ kind: StepPartKind.Text, text: sentence.slice(textStart, match.index) })
    }
    const kind = match.groups?.time ? StepPartKind.Time : StepPartKind.Heat
    parts.push({ kind, text: match[0] })
    textStart = match.index + match[0].length
  }

  if (textStart < sentence.length) {
    parts.push({ kind: StepPartKind.Text, text: sentence.slice(textStart) })
  }
  return parts
}

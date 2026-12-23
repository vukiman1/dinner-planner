import { expect, it } from 'vitest'
import { parseStep, StepPartKind } from '@/lib/parse-step'

function findTexts(step: string, kind: StepPartKind): string[] {
  return parseStep(step)
    .flat()
    .filter((part) => part.kind === kind)
    .map(({ text }) => text)
}

it('marks the heat and the time inside a sentence', () => {
  expect(parseStep('Xào lửa to 2–3 phút đến khi săn.')).toEqual([
    [
      { kind: StepPartKind.Text, text: 'Xào ' },
      { kind: StepPartKind.Heat, text: 'lửa to' },
      { kind: StepPartKind.Text, text: ' ' },
      { kind: StepPartKind.Time, text: '2–3 phút' },
      { kind: StepPartKind.Text, text: ' đến khi săn.' },
    ],
  ])
})

it('splits a step into sentences', () => {
  expect(parseStep('Rửa sạch. Thái mỏng.\nĐể ráo')).toHaveLength(3)
})

it.each([
  ['Hạ lửa vừa nhỏ', 'lửa vừa nhỏ'],
  ['Đun nhỏ lửa', 'nhỏ lửa'],
  ['Nướng 180°C', '180°C'],
])('recognises the heat in "%s"', (step, heat) => {
  expect(findTexts(step, StepPartKind.Heat)).toEqual([heat])
})

it.each(['Chần 30 giây', 'Hầm 1/2 tiếng', 'Ướp 1 giờ'])('recognises the time in "%s"', (step) => {
  expect(findTexts(step, StepPartKind.Time)).toHaveLength(1)
})

it('does not mark amounts and sizes', () => {
  const parts = parseStep('Thêm 1/2 thìa canh dầu, thái dày 0,7–1 cm').flat()

  expect(parts.map(({ kind }) => kind)).toEqual([StepPartKind.Text])
})

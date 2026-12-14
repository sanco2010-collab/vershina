import { expect, it } from 'vitest'
import { UNITS, readyUnits } from '../content'
import { PLACEMENT_MAX, checkSession, nextQuestion, placementKnown, placementSession, resultsByUnit, resultsFor } from './sessions'

it('проверка по одному разделу: по 1 вопросу из каждой темы, только этот раздел', () => {
  const s = checkSession(['m'])
  expect(s.questions.length).toBe(readyUnits('m').length)
  expect(s.questions.every(q => q.track === 'm')).toBe(true)
  const byUnit = resultsByUnit(s, s.questions.map(() => true), 'm')
  expect(byUnit.every(a => a.length === 1)).toBe(true)
})

it('тест уровня адаптивный: двоичный поиск по темам, по 2 вопроса на пробу', () => {
  // ученик знает первые 7 тем Math и 2 темы Reading & Writing
  const knows = { m: 7, r: 2 }
  const s = placementSession()
  const ans: boolean[] = []
  let i = 0
  while (i >= 0) {
    const q = s.questions[i]
    ans[i] = readyUnits(q.track).indexOf(UNITS[q.track][q.unitIndex]) < knows[q.track as 'm' | 'r']
    i = nextQuestion(s, ans, i)
  }
  expect(placementKnown(s, ans, 'm')).toBe(7)
  expect(placementKnown(s, ans, 'r')).toBe(2)
  expect(s.questions.length).toBeLessThanOrEqual(PLACEMENT_MAX)
  expect(new Set(s.questions.map(q => q.id)).size).toBe(s.questions.length)
  expect(resultsFor(s, ans, 'm').length).toBe(s.questions.filter(q => q.track === 'm').length)
})

it('проверка по обоим разделам: по 1 вопросу из темы', () => {
  const s = checkSession(['m', 'r'])
  expect(s.questions.length).toBe(readyUnits('m').length + readyUnits('r').length)
})

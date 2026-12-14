import { describe, expect, it } from 'vitest'
import { ALL_TRACKS, UNITS } from '.'

describe('контент', () => {
  const all = ALL_TRACKS.flatMap(t => UNITS[t])
  const questions = all.flatMap(u => [...u.practice, ...u.test, ...(u.extra ?? [])])
  it('id юнитов и вопросов уникальны', () => {
    const ids = all.flatMap(u => [u.id, ...[...u.practice, ...u.test, ...(u.extra ?? [])].map(q => q.id)])
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('у готовых юнитов есть карточки, задания практики и тестовые вопросы', () => {
    for (const u of all.filter(u => !u.comingSoon)) {
      expect(u.cards.length, u.id).toBeGreaterThan(0)
      expect(u.practice.length, u.id).toBeGreaterThanOrEqual(4)
      expect(u.test.length, u.id).toBeGreaterThan(0)
    }
  })
  it('у каждого вопроса 4 разных варианта, верный индекс, объяснение и шаги решения', () => {
    for (const q of questions) {
      expect(q.choices.length, q.id).toBe(4)
      expect(new Set(q.choices).size, q.id).toBe(4)
      expect(q.answer >= 0 && q.answer < 4, q.id).toBe(true)
      expect(q.explanation.length, q.id).toBeGreaterThan(0)
      expect(q.steps.length, q.id).toBeGreaterThanOrEqual(2)
    }
  })
  it('банк вырос: больше 500 заданий, у каждой темы Math и R&W есть дополнительные', () => {
    expect(questions.length).toBeGreaterThan(500)
    for (const u of [...UNITS.m, ...UNITS.r]) expect(u.comingSoon, u.id).toBeFalsy()
    for (const u of UNITS.m) expect((u.extra ?? []).length, u.id).toBeGreaterThanOrEqual(10)
  })
  it('в сгенерированных заданиях нет NaN, undefined и пустых вариантов', () => {
    for (const q of questions) {
      const text = [q.question, q.passage ?? '', q.explanation, ...q.steps, ...q.choices].join(' ')
      expect(text, q.id).not.toMatch(/NaN|undefined|Infinity|\[object/)
      for (const c of q.choices) expect(c.trim().length, q.id).toBeGreaterThan(0)
    }
  })
  it('сложность вопросов в допустимых пределах', () => {
    for (const q of questions) if (q.diff !== undefined) expect([1, 2, 3], q.id).toContain(q.diff)
  })
  it('в заданиях на слова с пропуском слово действительно убрано', () => {
    for (const q of UNITS.v.flatMap(u => [...u.practice, ...u.test]).filter(q => q.lead)) {
      expect(q.question, q.id).toContain('______')
      expect(q.question.toLowerCase(), q.id).not.toContain(q.choices[q.answer].toLowerCase())
    }
  })
})

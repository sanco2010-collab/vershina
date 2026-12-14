import { describe, expect, it } from 'vitest'
import { buildModule, estimateTheta, mockMinutes, mockQuestions, moduleSize, routeAfter, sectionResult } from './mock'
import { BANK } from '../content'

describe('пробник SAT', () => {
  it('размеры как в цифровом SAT', () => {
    expect(mockQuestions('full')).toBe(98)
    expect(mockMinutes('full')).toBe(134)
    expect(moduleSize('half', 'r')).toEqual({ n: 14, minutes: 16 })
    expect(mockQuestions('m')).toBe(44)
  })
  it('четыре модуля полного пробника без повторов вопросов', () => {
    const used = new Set<string>()
    const mods = [
      buildModule('r', 27, 'mix', used, 1),
      buildModule('r', 27, 'hard', used, 2),
      buildModule('m', 22, 'mix', used, 3),
      buildModule('m', 22, 'easy', used, 4),
    ]
    expect(mods.map(m => m.length)).toEqual([27, 27, 22, 22])
    const ids = mods.flat().map(q => q.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(mods[0].every(q => q.track !== 'm')).toBe(true)
    expect(mods[2].every(q => q.track === 'm')).toBe(true)
    // карточек слов в пробнике нет
    expect(mods.flat().some(q => q.track === 'v')).toBe(false)
  })
  it('трудный модуль действительно труднее', () => {
    const lvl = (ids: string[]) => ids.reduce((s, id) => s + BANK.find(b => b.q.id === id)!.level, 0) / ids.length
    const hard = buildModule('m', 22, 'hard', new Set(), 7).map(q => q.id)
    const easy = buildModule('m', 22, 'easy', new Set(), 7).map(q => q.id)
    expect(lvl(hard)).toBeGreaterThan(lvl(easy) + 0.5)
  })
  it('маршрут и балл', () => {
    expect(routeAfter(17, 27)).toBe('hard')
    expect(routeAfter(10, 27)).toBe('easy')
    const items = (ok: number, n: number, b: number) => Array.from({ length: n }, (_, i) => ({ b, ok: i < ok }))
    const perfect = sectionResult([...items(22, 22, 0), ...items(22, 22, 1.5)], [22, 22], 'hard')
    expect(perfect.score).toBe(800)
    const easy = sectionResult([...items(22, 22, -1), ...items(22, 22, -1)], [22, 22], 'easy')
    expect(easy.score).toBeLessThanOrEqual(650)
    const half = sectionResult([...items(11, 22, 0), ...items(5, 22, -0.8)], [11, 5], 'easy')
    expect(half.score).toBeGreaterThan(300)
    expect(half.score).toBeLessThan(550)
    expect(half.lo).toBeLessThanOrEqual(half.score)
    expect(half.hi).toBeGreaterThanOrEqual(half.score)
    // больше верных — выше балл
    expect(estimateTheta(items(15, 20, 0)).theta).toBeGreaterThan(estimateTheta(items(10, 20, 0)).theta)
  })
})

import { describe, expect, it } from 'vitest'
import { UNITS } from '../content'
import {
  applyCheck, applyPlacement, completeLesson, currentUnit, freshProgress, isUnitDone, isUnitOpen, passScore,
  isStageOpen,
} from './progress'

const SAT = { m: UNITS.m, r: UNITS.r }

describe('прогресс', () => {
  it('в начале открыт только первый юнит', () => {
    const p = freshProgress()
    expect(isUnitOpen(p, UNITS.m, 'm', 0)).toBe(true)
    expect(isUnitOpen(p, UNITS.m, 'm', 1)).toBe(false)
    expect(currentUnit(p, UNITS.m, 'm')).toBe(0)
  })
  it('порог прохождения: 3 из 4, 4 из 6', () => {
    expect(passScore(4)).toBe(3)
    expect(passScore(6)).toBe(4)
  })
  it('3 из 4 проходит юнит и открывает следующий, 2 из 4 — нет', () => {
    const p = freshProgress()
    expect(completeLesson(p, 'm', 0, 'm1', 2, 4)).toBe(p)
    const n = completeLesson(p, 'm', 0, 'm1', 3, 4)
    expect(n.stars.m1).toBe(2)
    expect(isUnitOpen(n, UNITS.m, 'm', 1)).toBe(true)
    expect(currentUnit(n, UNITS.m, 'm')).toBe(1)
  })
  it('тест уровня засчитывает известные темы, и ученик начинает с незнакомой', () => {
    const p = applyPlacement(freshProgress(), { m: 3, r: 0 }, SAT)
    expect(p.placed).toBe(true)
    expect(['m1', 'm2', 'm3'].every(id => isUnitDone(p, id))).toBe(true)
    expect(isUnitDone(p, 'm4')).toBe(false)
    expect(currentUnit(p, UNITS.m, 'm')).toBe(3)
    expect(currentUnit(p, UNITS.r, 'r')).toBe(0)
    expect(p.placedOut).not.toContain('r1')
  })
  it('проверка уровня засчитывает темы без ошибок и обновляет прогресс', () => {
    const p = { ...freshProgress(), placed: true }
    const { progress, credited } = applyCheck(p, { m: [[true, true], [true, false], [true, true]] }, SAT)
    expect(credited).toEqual(['m1', 'm3'])
    expect(isUnitDone(progress, 'm1')).toBe(true)
    expect(isUnitDone(progress, 'm2')).toBe(false)
    expect(currentUnit(progress, UNITS.m, 'm')).toBe(1)
  })
  it('замок: этап 2 закрыт, пока не пройден весь этап 1', () => {
    const i7 = UNITS.m.findIndex(u => u.id === 'm7')
    const p = { ...freshProgress(), unlocked: { m: 20, r: 1, v: 1 } }
    expect(isStageOpen(p, UNITS.m, 2)).toBe(false)
    expect(isUnitOpen(p, UNITS.m, 'm', i7)).toBe(false)
    const done = { ...p, stars: Object.fromEntries(UNITS.m.filter(u => u.stage === 1).map(u => [u.id, 2])) }
    expect(isStageOpen(done, UNITS.m, 2)).toBe(true)
    expect(isUnitOpen(done, UNITS.m, 'm', i7)).toBe(true)
    expect(currentUnit(done, UNITS.m, 'm')).toBe(i7)
    expect(isStageOpen(done, UNITS.m, 3)).toBe(false)
  })
})

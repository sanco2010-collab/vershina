import { describe, expect, it } from 'vitest'
import { BANK } from '../content'
import { difficulty, freshRating, MIN_ANSWERS, pCorrect, sectionEstimate, thetaToScore, totalEstimate, updateRating } from './ability'
import { estimateScore, freshProgress, recordAnswer } from './progress'

/** Смоделировать ученика с уровнем trueTheta: отвечает верно с вероятностью pCorrect. */
function simulate(trueTheta: number, n: number, seed = 1) {
  let x = seed
  const rnd = () => ((x = (x * 16807) % 2147483647) / 2147483647)
  let r = freshRating()
  for (let i = 0; i < n; i++) {
    const b = difficulty(1 + (i % 3), (1 + (i % 3)) as 1 | 2 | 3)
    r = updateRating(r, b, rnd() < pCorrect(trueTheta, b))
  }
  return r
}

describe('оценка балла', () => {
  it('шкала: θ=0 → 500, края 200..800, монотонно', () => {
    expect(thetaToScore(0)).toBe(500)
    expect(thetaToScore(-10)).toBeGreaterThanOrEqual(200)
    expect(thetaToScore(10)).toBeLessThanOrEqual(800)
    expect(thetaToScore(1)).toBeGreaterThan(thetaToScore(0.5))
  })
  it('сильный ученик получает высокий балл, слабый — низкий', () => {
    const strong = sectionEstimate(simulate(2.5, 60))
    const weak = sectionEstimate(simulate(-2, 60))
    expect(strong.score).toBeGreaterThan(620)
    expect(weak.score).toBeLessThan(420)
  })
  it('верный ответ на трудный вопрос поднимает больше, чем на лёгкий', () => {
    const r = freshRating()
    expect(updateRating(r, 1.6, true).theta).toBeGreaterThan(updateRating(r, -1.2, true).theta)
    expect(updateRating(r, -1.2, false).theta).toBeLessThan(updateRating(r, 1.6, false).theta)
  })
  it('диапазон сужается с числом ответов, балл показывается после MIN_ANSWERS', () => {
    const few = sectionEstimate(simulate(0, 3))
    const many = sectionEstimate(simulate(0, 80))
    expect(few.ready).toBe(false)
    expect(many.ready).toBe(true)
    expect(many.hi - many.lo).toBeLessThan(few.hi - few.lo)
    expect(MIN_ANSWERS).toBeGreaterThan(3)
  })
  it('ответы ученика обновляют балл раздела и журнал', () => {
    let p = freshProgress()
    const m = BANK.filter(b => b.track === 'm').slice(0, 10)
    for (const b of m) p = recordAnswer(p, b.q.id, 'm', true)
    expect(p.ability.m.n).toBe(10)
    expect(p.ability.r.n).toBe(0)
    expect(p.log).toHaveLength(10)
    const e = estimateScore(p)
    expect(e.m.score).toBeGreaterThan(500)
    expect(e.ready).toBe(false)
    expect(totalEstimate(p.ability).total).toBe(e.total)
  })
  it('слова считаются в Reading & Writing', () => {
    const v = BANK.find(b => b.track === 'v')!
    expect(recordAnswer(freshProgress(), v.q.id, 'v', true).ability.r.n).toBe(1)
  })
})

import { describe, expect, it } from 'vitest'
import { BANK } from '../content'
import { activeMistakes, bookAnswer, dueMistakes, INTERVALS, migrateMistakes, reasonShares, setReason, similarQuestion } from './mistakes'
import { freshProgress, recordAnswer } from './progress'
import { reviewSession } from './sessions'

const day = (n: number) => new Date(2026, 11, 14 + n, 10)

describe('Smart Mistake Bank', () => {
  it('ошибка повторяется через 1, 3, 7, 14, 30 дней и побеждается после пяти верных повторов', () => {
    let b = bookAnswer({}, 'q', false, day(0))
    expect(b.q.due).toBe('2026-12-15')
    let t = 0
    for (let i = 0; i < INTERVALS.length; i++) {
      t += INTERVALS[i]
      // раньше срока верный ответ не двигает ступень
      expect(bookAnswer(b, 'q', true, day(t - 1)).q.box).toBe(b.q.box)
      b = bookAnswer(b, 'q', true, day(t))
    }
    expect(b.q.mastered).toBe(true)
  })
  it('новая ошибка начинает цикл заново', () => {
    let b = bookAnswer({}, 'q', false, day(0))
    b = bookAnswer(b, 'q', true, day(1))
    expect(b.q.box).toBe(1)
    b = bookAnswer(b, 'q', false, day(2))
    expect(b.q).toMatchObject({ box: 0, wrong: 2, due: '2026-12-17' })
  })
  it('сегодняшние повторы и причины ошибок', () => {
    const ids = BANK.slice(0, 4).map(x => x.q.id)
    let p = freshProgress()
    for (const id of ids) p = recordAnswer(p, id, 'm', false, day(0))
    expect(dueMistakes(p, day(0))).toEqual([])
    expect(dueMistakes(p, day(1))).toEqual(ids)
    p = setReason(setReason(setReason(p, ids[0], 'careless'), ids[1], 'careless'), ids[2], 'rule')
    expect(reasonShares(p)).toEqual([
      { reason: 'careless', n: 2, share: 67 },
      { reason: 'rule', n: 1, share: 33 },
    ])
  })
  it('похожее задание — другой вариант того же шаблона', () => {
    const gen = BANK.find(x => /-g\d+-1$/.test(x.q.id))!.q.id
    const sim = similarQuestion(gen, 3)
    expect(sim).not.toBe(gen)
    expect(sim.replace(/\d+$/, '')).toBe(gen.replace(/\d+$/, ''))
  })
  it('повтор похожим заданием засчитывается исходной ошибке', () => {
    const gen = BANK.find(x => /^m2-g1-1$/.test(x.q.id))!.q.id
    let p = recordAnswer(freshProgress(), gen, 'm', false, day(0))
    const s = reviewSession(p, day(1))
    expect(s.questions).toHaveLength(1)
    const q = s.questions[0]
    expect(q.reviewOf).toBe(gen)
    p = recordAnswer(p, q.id, 'm', true, day(1), { reviewOf: q.reviewOf })
    expect(p.mistakeBook[gen].box).toBe(1)
    expect(activeMistakes(p)).toEqual([gen])
  })
  it('старый список ошибок переносится', () => {
    expect(Object.keys(migrateMistakes(['a', 'b']))).toEqual(['a', 'b'])
  })
})

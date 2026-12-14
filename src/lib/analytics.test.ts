import { describe, expect, it } from 'vitest'
import { BANK, UNITS } from '../content'
import { activity, DOMAINS, domainStats, scoreTrend, summary, timeStats, weakestUnits } from './analytics'
import { freshProgress, recordAnswer } from './progress'

const day = (n: number, h = 10) => new Date(2026, 11, 1 + n, h)

describe('аналитика', () => {
  it('все готовые темы распределены по доменам SAT', () => {
    const mapped = new Set(DOMAINS.flatMap(d => d.units))
    for (const t of ['m', 'r', 'v'] as const) for (const u of UNITS[t]) expect(mapped.has(u.id), u.id).toBe(true)
  })
  it('точность по доменам, слабые темы и время', () => {
    let p = freshProgress()
    const m1 = BANK.filter(b => UNITS[b.track][b.unitIndex].id === 'm1').slice(0, 6)
    const r3 = BANK.filter(b => UNITS[b.track][b.unitIndex].id === 'r3').slice(0, 6)
    m1.forEach((b, i) => (p = recordAnswer(p, b.q.id, 'm', i < 2, day(0), { sec: 120 })))
    r3.forEach(b => (p = recordAnswer(p, b.q.id, 'r', true, day(1), { sec: 60 })))
    const d = domainStats(p)
    expect(d.find(x => x.id === 'psda')).toMatchObject({ n: 6, ok: 2, acc: 33 })
    expect(d.find(x => x.id === 'sec')).toMatchObject({ n: 6, ok: 6, acc: 100 })
    expect(weakestUnits(p).map(u => u.unitId)).toEqual(['m1'])
    expect(timeStats(p)).toEqual([
      { sec: 'm', avg: 120, n: 6, pace: 95 },
      { sec: 'r', avg: 60, n: 6, pace: 71 },
    ])
  })
  it('динамика балла появляется, когда по обоим разделам хватает ответов', () => {
    let p = freshProgress()
    const ms = BANK.filter(b => b.track === 'm').slice(0, 8)
    const rs = BANK.filter(b => b.track === 'r').slice(0, 8)
    ms.forEach(b => (p = recordAnswer(p, b.q.id, 'm', true, day(0))))
    expect(scoreTrend(p)).toEqual([])
    rs.forEach(b => (p = recordAnswer(p, b.q.id, 'r', true, day(2))))
    const tr = scoreTrend(p)
    expect(tr).toHaveLength(1)
    expect(tr[0].day).toBe('2026-12-03')
    // совпадает с баллом в углу
    expect(tr[0].m).toBeGreaterThan(400)
  })
  it('активность и сводка по неделям', () => {
    let p = freshProgress()
    const q = BANK[0].q.id
    p = recordAnswer(p, q, 'm', true, day(0))
    p = recordAnswer(p, q, 'm', false, day(10))
    p = recordAnswer(p, q, 'm', true, day(10))
    const a = activity(p, day(10), 14)
    expect(a).toHaveLength(14)
    expect(a.at(-1)).toEqual({ day: '2026-12-11', n: 2 })
    expect(a.at(-11)).toEqual({ day: '2026-12-01', n: 1 })
    const s = summary(p, day(10, 12))
    expect(s.week).toMatchObject({ n: 2, ok: 1, acc: 50 })
    expect(s.prev).toMatchObject({ n: 1, acc: 100 })
  })
})

import { describe, expect, it } from 'vitest'
import { BANK } from '../content'
import { BADGES, grantBadges, newBadges } from './achievements'
import { freshProgress, recordAnswer } from './progress'
import { wrapped } from './wrapped'

describe('достижения и Wrapped', () => {
  it('открываются один раз и дают XP', () => {
    let p = freshProgress()
    expect(newBadges(p)).toEqual([])
    for (const b of BANK.slice(0, 10)) p = recordAnswer(p, b.q.id, b.track, true, new Date(2026, 11, 14, 22))
    const g = grantBadges(p)
    expect(g.earned.map(b => b.id)).toEqual(['answers10'])
    expect(g.progress.xp).toBe(p.xp + 25)
    expect(newBadges(g.progress)).toEqual([])
    expect(new Set(BADGES.map(b => b.id)).size).toBe(BADGES.length)
  })
  it('итоги: ответы, дни, «сова» за поздние занятия', () => {
    let p = freshProgress()
    for (const [i, b] of BANK.slice(0, 12).entries()) p = recordAnswer(p, b.q.id, b.track, i % 3 !== 0, new Date(2026, 11, 10 + (i % 2), 23), { sec: 60 })
    const w = wrapped(p)
    expect(w).toMatchObject({ answers: 12, correct: 8, minutes: 12, days: 2, persona: 'owl' })
    expect(w.topTopic).not.toBeNull()
  })
})

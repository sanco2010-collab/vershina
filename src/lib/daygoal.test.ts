import { describe, expect, it } from 'vitest'
import { applyDayGoal, freshProgress, todayXp, touchStreak } from './progress'

const at = (s: string) => new Date(`${s}T12:00:00`)

describe('day XP goal (streak)', () => {
  it('counts today XP and grows the streak only when the goal is met', () => {
    const p0 = { ...freshProgress(), dayGoal: 20 }
    const p1 = applyDayGoal(p0, { ...p0, xp: 10 }, at('2026-12-14'))
    expect(todayXp(p1, at('2026-12-14'))).toBe(10)
    expect(p1.streak).toBe(0)
    const p2 = applyDayGoal(p1, { ...p1, xp: 20 }, at('2026-12-14'))
    expect(p2.streak).toBe(1)
    expect(p2.lastActiveDay).toBe('2026-12-14')
    expect(p2.celebrate).toMatchObject({ from: 0, n: 1, mile: null })
    const p3 = applyDayGoal(p2, { ...p2, xp: 40 }, at('2026-12-14'))
    expect(p3.streak).toBe(1)
  })
  it('XP spent (freeze) does not count, new day starts from 0', () => {
    const p0 = { ...freshProgress(), xp: 100, dayXp: { day: '2026-12-13', xp: 30 } }
    expect(todayXp(p0, at('2026-12-14'))).toBe(0)
    const p1 = applyDayGoal(p0, { ...p0, xp: 50 }, at('2026-12-14'))
    expect(todayXp(p1, at('2026-12-14'))).toBe(0)
  })
  it('gives the 3-day reward once with bonus XP', () => {
    const p0 = { ...freshProgress(), dayGoal: 10, streak: 2, lastActiveDay: '2026-12-13' }
    const p1 = applyDayGoal(p0, { ...p0, xp: 10 }, at('2026-12-14'))
    expect(p1.streak).toBe(3)
    expect(p1.streakRewards).toEqual([3])
    expect(p1.xp).toBe(20)
    expect(p1.celebrate).toMatchObject({ n: 3, mile: 3, bonus: 10 })
  })
  it('remembers days saved by a freeze', () => {
    const p = touchStreak({ ...freshProgress(), streak: 5, lastActiveDay: '2026-12-11', freezes: 2 }, at('2026-12-14'))
    expect(p.streak).toBe(6)
    expect(p.frozenDays).toEqual(['2026-12-12', '2026-12-13'])
  })
})

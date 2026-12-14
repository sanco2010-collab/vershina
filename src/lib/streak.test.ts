import { describe, expect, it } from 'vitest'
import { buyFreeze, freshProgress, lastWeek, liveStreak, touchStreak } from './progress'

const d = (day: number, h = 10) => new Date(2026, 11, day, h)

describe('ударный режим', () => {
  it('серия растёт по дням подряд, лучшая серия запоминается', () => {
    let p = freshProgress()
    for (let i = 1; i <= 4; i++) p = touchStreak(p, d(i))
    expect(p.streak).toBe(4)
    expect(p.bestStreak).toBe(4)
    expect(p.activeDays).toEqual(['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04'])
  })
  it('вчерашняя серия видна сегодня, после пропуска без заморозки — 0', () => {
    const p = touchStreak(touchStreak(freshProgress(), d(1)), d(2))
    expect(liveStreak(p, d(3))).toBe(2)
    expect(liveStreak(p, d(4))).toBe(0)
    expect(touchStreak(p, d(4)).streak).toBe(1)
    expect(touchStreak(p, d(4)).bestStreak).toBe(2)
  })
  it('заморозка спасает пропущенный день и тратится', () => {
    let p = { ...touchStreak(touchStreak(freshProgress(), d(1)), d(2)), xp: 120 }
    p = buyFreeze(p)
    expect(p.freezes).toBe(1)
    expect(p.xp).toBe(70)
    expect(liveStreak(p, d(4))).toBe(2)
    p = touchStreak(p, d(4))
    expect(p.streak).toBe(3)
    expect(p.freezes).toBe(0)
  })
  it('заморозок не больше двух и нужна XP', () => {
    let p = { ...freshProgress(), xp: 1000 }
    p = buyFreeze(buyFreeze(buyFreeze(p)))
    expect(p.freezes).toBe(2)
    expect(p.xp).toBe(900)
    expect(buyFreeze({ ...freshProgress(), xp: 10 }).freezes).toBe(0)
  })
  it('неделя: 7 дней, сегодня последний', () => {
    const p = touchStreak(freshProgress(), d(14))
    const w = lastWeek(p, d(14))
    expect(w).toHaveLength(7)
    expect(w[6]).toMatchObject({ day: '2026-12-14', active: true })
    expect(w[5].active).toBe(false)
  })
})

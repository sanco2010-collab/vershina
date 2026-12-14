import { describe, expect, it } from 'vitest'
import { BANK, UNITS } from '../content'
import { road, todayMission, weakestSection, weeklyGain } from './plan'
import { freshProgress, recordAnswer } from './progress'

const at = (d: number, h = 10) => new Date(2026, 11, 14 + d, h)

describe('Road to 1600', () => {
  it('миссия для новичка: урок слабого раздела и слова', () => {
    const p = { ...freshProgress(), placed: true, goal: { target: 1400, minutes: 45 } }
    const m = todayMission(p, at(0))
    expect(m.map(i => i.kind)).toEqual(['lesson', 'vocab'])
    expect(m.every(i => !i.done)).toBe(true)
  })
  it('ошибки к повторению идут первыми, слабая тема — в тренировку', () => {
    let p = { ...freshProgress(), placed: true, goal: { target: 1400, minutes: 60 } }
    const m1 = BANK.filter(b => UNITS[b.track][b.unitIndex].id === 'm1').slice(0, 5)
    m1.forEach(b => (p = recordAnswer(p, b.q.id, 'm', false, at(-2))))
    const items = todayMission(p, at(0))
    expect(items[0]).toMatchObject({ kind: 'review', n: 5, done: false })
    expect(items.find(i => i.kind === 'drill')).toMatchObject({ track: 'm', unitIndex: 0 })
    expect(weakestSection(p)).toBe('m')
    // понедельник — без пробника; суббота — с пробником (60+ минут)
    expect(items.some(i => i.kind === 'mock')).toBe(false)
    expect(todayMission(p, new Date(2026, 11, 19, 10)).some(i => i.kind === 'mock')).toBe(true)
  })
  it('успеваем ли к экзамену и сколько минут нужно', () => {
    let p = { ...freshProgress(), placed: true, satDate: '2027-03-13', goal: { target: 1600, minutes: 20 } }
    const ms = BANK.filter(b => b.track === 'm').slice(0, 10)
    const rs = BANK.filter(b => b.track === 'r').slice(0, 10)
    ms.forEach((b, i) => (p = recordAnswer(p, b.q.id, 'm', i % 2 === 0, at(0))))
    rs.forEach((b, i) => (p = recordAnswer(p, b.q.id, 'r', i % 2 === 0, at(0))))
    const r = road(p, at(0))
    expect(r.current).not.toBeNull()
    expect(r.gap).toBeGreaterThan(0)
    expect(r.onTrack).toBe(false)
    expect(r.minutesNeeded!).toBeGreaterThan(20)
    const easy = road({ ...p, goal: { target: 400, minutes: 20 } }, at(0))
    expect(easy).toMatchObject({ gap: 0, onTrack: true, weeks: 0 })
    expect(weeklyGain(60, 1000)).toBeGreaterThan(weeklyGain(60, 1450))
  })
})

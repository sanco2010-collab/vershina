import { describe, expect, it } from 'vitest'
import { dailyTasks, daysUntil, freshProgress, recordAnswer, recordLessonDone, toggleSaved, weeklyPace } from './progress'
import { practiceSession } from './sessions'
import { BANK } from '../content'
import { activeMistakes } from './mistakes'

const day1 = new Date(2026, 11, 14, 10)
const day2 = new Date(2026, 11, 15, 10)

describe('ежедневные задания и ошибки', () => {
  it('ответы считаются, ошибки попадают в книгу ошибок', () => {
    let p = recordAnswer(freshProgress(), 'm1-p1', 'm', false, day1)
    expect(activeMistakes(p)).toEqual(['m1-p1'])
    p = recordAnswer(p, 'm1-p1', 'm', false, day1)
    expect(p.mistakeBook['m1-p1'].wrong).toBe(2)
    // верный ответ в тот же день не убирает ошибку: нужен повтор через день
    p = recordAnswer(p, 'm1-p1', 'm', true, day1)
    expect(activeMistakes(p)).toEqual(['m1-p1'])
    expect(p.answered).toBe(3)
    expect(p.correctTotal).toBe(1)
    expect(p.daily).toMatchObject({ answered: 3, correct: 1, vocab: 0 })
  })
  it('задания дня начинаются заново на следующий день', () => {
    let p = freshProgress()
    for (let i = 0; i < 12; i++) p = recordAnswer(p, `v1-p${i}`, 'v', true, day1)
    p = recordLessonDone(p, day1)
    const t1 = dailyTasks(p, day1)
    expect(t1.every(t => t.have === t.need)).toBe(true)
    expect(dailyTasks(p, day2).every(t => t.have === 0)).toBe(true)
  })
  it('сохранение вопроса включается и выключается', () => {
    const p = toggleSaved(freshProgress(), 'r1-p1')
    expect(p.saved).toEqual(['r1-p1'])
    expect(toggleSaved(p, 'r1-p1').saved).toEqual([])
  })
  it('дни до SAT и темп', () => {
    expect(daysUntil('2026-12-21', day1)).toBe(7)
    expect(daysUntil('', day1)).toBeNull()
    expect(daysUntil('2026-12-01', day1)).toBeLessThan(0)
    expect(weeklyPace(10, 14)).toBe(5)
    expect(weeklyPace(10, -1)).toBeNull()
  })
})

describe('банк заданий', () => {
  it('в банке все вопросы готовых юнитов, тренировка собирается по id', () => {
    expect(BANK.length).toBeGreaterThan(100)
    const ids = BANK.slice(0, 3).map(b => b.q.id)
    const s = practiceSession([...ids, 'нет-такого'])
    expect(s.kind).toBe('practice')
    expect(s.questions.map(q => q.id)).toEqual(ids)
  })
})

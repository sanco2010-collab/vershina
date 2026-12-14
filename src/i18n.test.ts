import { expect, it } from 'vitest'
import { ALL_TRACKS, UNITS } from './content'
import { ALL_KEYS, gradeLabel, makeT, unitTitle } from './i18n'

it('во всех трёх языках одинаковый набор строк', () => {
  const ru = ALL_KEYS('ru').sort()
  expect(ALL_KEYS('en').sort()).toEqual(ru)
  expect(ALL_KEYS('kk').sort()).toEqual(ru)
})

it('у каждого юнита есть название на английском и казахском', () => {
  for (const u of ALL_TRACKS.flatMap(t => UNITS[t])) {
    expect(unitTitle('en', u), u.id).not.toBe(u.title)
    expect(unitTitle('kk', u), u.id).not.toBe(u.title)
  }
})

it('подстановки и классы', () => {
  expect(makeT('en')('ofN', { a: 2, b: 6 })).toBe('2 of 6')
  expect(gradeLabel('en', 'с 5 класса')).toBe('Grade 5+')
  expect(gradeLabel('kk', '7–9 класс')).toBe('7–9 сынып')
})
